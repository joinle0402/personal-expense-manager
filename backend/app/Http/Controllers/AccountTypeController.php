<?php

namespace App\Http\Controllers;

use App\Http\Requests\AccountTypes\StoreAccountTypeRequest;
use App\Http\Requests\AccountTypes\UpdateAccountTypeRequest;
use App\Http\Resources\AccountTypeResource;
use App\Models\AccountType;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Symfony\Component\HttpFoundation\Response as StatusCode;

class AccountTypeController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $models = AccountType::query()
            ->when($request->filled('search'), function (Builder $query) use ($request) {
                $likeExpression = "%{$request->string('search')->trim()}%";
                $query->where(fn($query) => $query->where('code', 'like', $likeExpression)->orWhere('name', 'like', $likeExpression));
            })
            ->when($request->filled('active'), fn($query) => $query->whereActive($request->boolean('active')))
            ->orderByDesc('id')
            ->paginate($request->integer('limit', 10));
        return AccountTypeResource::collection($models);
    }

    public function store(StoreAccountTypeRequest $request): JsonResponse
    {
        $model = AccountType::create($request->validated());
        return (new AccountTypeResource($model))->response()->setStatusCode(StatusCode::HTTP_CREATED);
    }

    public function show(AccountType $accountType): AccountTypeResource
    {
        return new AccountTypeResource($accountType);
    }

    public function update(UpdateAccountTypeRequest $request, AccountType $accountType)
    {
        $accountType->update($request->validated());
        return new AccountTypeResource($accountType);
    }

    public function destroy(AccountType $accountType)
    {
        $accountType->delete();
        return response()->noContent();
    }
}
