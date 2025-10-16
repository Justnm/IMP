<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ImportTransitionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        $statuses = array_keys(config('workflow.imports.transitions'));

        return [
            'next_status' => ['required', 'string', Rule::in($statuses)],
            'note' => ['required', 'string', 'min:3'],
        ];
    }
}
