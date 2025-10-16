<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ImportTransitionRequest;
use App\Models\Import;
use App\Models\ImportEvent;
use App\Policies\ImportPolicy;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Log;

class ImportController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(Import::class, 'import');
    }

    public function index(Request $request): JsonResponse
    {
        $query = Import::query();

        if ($status = $request->string('filter.status')->toString()) {
            $query->where('status', $status);
        }

        if ($customerId = $request->integer('filter.customer_id')) {
            $query->where('customer_id', $customerId);
        }

        if ($request->has(['sort'])) {
            $direction = $request->string('direction', 'asc')->toString();
            $query->orderBy($request->string('sort')->toString(), $direction);
        }

        /** @var LengthAwarePaginator $imports */
        $imports = $query->paginate(
            perPage: (int) $request->input('per_page', 15)
        );

        return response()->json([
            'data' => $imports->items(),
            'meta' => [
                'current_page' => $imports->currentPage(),
                'last_page' => $imports->lastPage(),
                'per_page' => $imports->perPage(),
                'total' => $imports->total(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $this->authorize('create', Import::class);

        $validated = $request->validate([
            'customer_id' => ['required', 'exists:customers,id'],
            'vehicle_id' => ['nullable', 'exists:vehicles,id'],
            'status' => ['required', 'string'],
            'incoterm' => ['required', 'string'],
            'port_depart' => ['required', 'string'],
            'port_arrivee' => ['required', 'string'],
        ]);

        $import = Import::create($validated);

        return response()->json(['data' => $import], 201);
    }

    public function show(Import $import): JsonResponse
    {
        $timeline = ImportEvent::where('import_id', $import->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $import,
            'timeline' => $timeline,
        ]);
    }

    public function update(Request $request, Import $import): JsonResponse
    {
        $this->authorize('update', $import);

        $validated = $request->validate([
            'incoterm' => ['sometimes', 'string'],
            'port_depart' => ['sometimes', 'string'],
            'port_arrivee' => ['sometimes', 'string'],
            'transporteur' => ['nullable', 'string'],
            'eta' => ['nullable', 'date'],
            'etd' => ['nullable', 'date'],
            'commentaires' => ['nullable', 'array'],
        ]);

        $import->update($validated);

        return response()->json(['data' => $import]);
    }

    public function destroy(Import $import): JsonResponse
    {
        $this->authorize('delete', $import);

        $import->delete();

        return response()->json(status: 204);
    }

    public function transition(ImportTransitionRequest $request, Import $import): JsonResponse
    {
        Gate::authorize('transition', [ImportPolicy::class, $import, $request->string('next_status')->toString()]);

        $nextStatus = $request->string('next_status')->toString();

        // En production on persisterait la transition et lancerait des jobs ; ici on journalise.
        Log::info('Import transition', [
            'import_id' => $import->id,
            'from' => $import->status,
            'to' => $nextStatus,
            'by' => $request->user()->id,
            'note' => $request->string('note')->toString(),
        ]);

        $import->status = $nextStatus;
        $import->save();

        ImportEvent::create([
            'import_id' => $import->id,
            'status' => $nextStatus,
            'actor_id' => $request->user()->id,
            'note' => $request->string('note')->toString(),
        ]);

        return response()->json(['data' => $import->fresh()]);
    }

    public function timeline(Import $import): JsonResponse
    {
        $events = ImportEvent::where('import_id', $import->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $events,
            'meta' => ['count' => $events->count()],
        ]);
    }
}
