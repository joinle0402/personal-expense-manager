<?php

namespace App\Http\Requests\AccountTypes;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAccountTypeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('code')) {
            $this->merge([
                'code' => strtoupper(trim($this->input('code'))),
            ]);
        }
    }

    public function rules(): array
    {
        $modelId = $this->filled('code') ? $this->route('account_type')?->id : 0;
        return [
            'code' => 'sometimes|string|max:50|regex:/^[A-Z][A-Z0-9_]*$/|unique:account_types,code,'.$modelId,
            'name' => 'sometimes|string|max:255',
            'icon' => 'sometimes|string|max:50|regex:/^[a-z0-9]+(-[a-z0-9]+)*$/',
            'active' => 'sometimes|boolean',
        ];
    }

    public function attributes(): array
    {
        return [
            'code' => 'Mã loại tài khoản',
            'name' => 'Tên loại tài khoản',
            'icon' => 'Biểu tượng',
            'active' => 'Trạng thái',
        ];
    }
}
