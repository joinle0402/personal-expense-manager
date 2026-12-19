<?php

namespace App\Http\Requests\Category;

use App\Enums\CategoryType;
use Illuminate\Foundation\Http\FormRequest;

class UpdateCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        $category = $this->route('category');
        $userId = $this->user()->id;
        $type = $this->input('type');
        $categoryTypes = implode(',', CategoryType::values());
        return [
            'name' => "sometimes|string|max:255|unique:categories,name,{$category->id},id,user_id,$userId,type,$type",
            'type' => "sometimes|in:$categoryTypes",
            'active' => "sometimes|boolean",
        ];
    }
}
