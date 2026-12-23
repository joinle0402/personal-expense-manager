<?php

namespace App\Http\Requests\Category;

use App\Enums\CategoryColor;
use App\Enums\CategoryType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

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
            'icon' => "sometimes|string|max:50|regex:/^[a-z0-9]+(-[a-z0-9]+)*$/",
            'active' => "sometimes|boolean",
            'color' => ['sometimes', Rule::in(array_column(CategoryColor::cases(), 'value'))],
        ];
    }
}
