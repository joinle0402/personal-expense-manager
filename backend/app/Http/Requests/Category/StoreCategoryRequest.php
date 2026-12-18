<?php

namespace App\Http\Requests\Category;

use App\Enums\CategoryType;
use Illuminate\Foundation\Http\FormRequest;

class StoreCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        $userId = $this->user()->id;
        $type = $this->input('type');
        $categoryTypes = implode(',', CategoryType::values());
        return [
            'name' => "required|string|max:255|unique:categories,name,NULL,id,user_id,$userId,type,$type",
            'type' => "required|in:$categoryTypes",
            'active' => "sometimes|boolean",
        ];
    }
}
