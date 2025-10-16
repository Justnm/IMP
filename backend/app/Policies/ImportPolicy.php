<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\Import;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class ImportPolicy
{
    use HandlesAuthorization;

    public function viewAny(User $user): bool
    {
        return $user->hasAnyRole(['Admin', 'Agent', 'Comptable', 'Lecture']);
    }

    public function view(User $user, Import $import): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return $user->hasAnyRole(['Admin', 'Agent']);
    }

    public function update(User $user, Import $import): bool
    {
        return $user->hasAnyRole(['Admin', 'Agent']);
    }

    public function transition(User $user, Import $import, string $nextStatus): bool
    {
        if (! $this->update($user, $import)) {
            return false;
        }

        $allowedTransitions = config('workflow.imports.transitions');
        $current = $import->status;

        if (! isset($allowedTransitions[$current])) {
            return false;
        }

        return in_array($nextStatus, $allowedTransitions[$current], true);
    }

    public function delete(User $user, Import $import): bool
    {
        return $user->hasRole('Admin');
    }
}
