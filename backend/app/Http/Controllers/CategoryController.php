<?php

namespace App\Http\Controllers;

use App\Http\Requests\Category\StoreCategoryRequest;
use App\Http\Requests\Category\UpdateCategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CategoryController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $models = $request->user()
            ->categories()
            ->when($request->filled('search'), fn($query) => $query->where('name', 'like', '%' . $request->input('search') . '%'))
            ->when($request->filled('type'), fn($query) => $query->where('type', $request->input('type')))
            ->when($request->filled('active'), fn($query) => $query->where('active', $request->boolean('active')))
            ->orderByDesc('id')
            ->paginate($request->integer('limit', 5));
        return CategoryResource::collection($models);
    }

    public function store(StoreCategoryRequest $request): CategoryResource
    {
        $model = $request->user()->categories()->create($request->validated());
        return new CategoryResource($model);
    }

    public function show(Category $category)
    {
        return CategoryResource::make($category);
    }

    public function update(UpdateCategoryRequest $request, Category $category)
    {
        $category->update($request->validated());
        return new CategoryResource($category);
    }

    public function destroy(Category $category)
    {
        $category->delete();
        return response()->noContent();
    }
}
