<?php

use App\Models\AccountType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;

uses(RefreshDatabase::class);

describe('khi chưa đăng nhập', function () {
    it('từ chối mọi request với 401', function (string $method, string $uri) {
        $this->json($method, $uri)->assertUnauthorized();
    })->with([
        'danh sách' => ['GET', '/api/v1/account-types'],
        'tạo mới' => ['POST', '/api/v1/account-types'],
        'chi tiết' => ['GET', '/api/v1/account-types/1'],
        'cập nhật' => ['PATCH', '/api/v1/account-types/1'],
        'xóa' => ['DELETE', '/api/v1/account-types/1'],
    ]);
});

describe('Khi đã đăng nhập', function () {
    beforeEach(fn () => Sanctum::actingAs(User::factory()->create()));
    describe('GET /api/v1/account-types', function () {
        it('Trả về danh sách có phân trang và đúng cấu trúc', function () {
            AccountType::factory()->count(3)->create();
            $this->json('GET', '/api/v1/account-types')
                ->assertOk()
                ->assertJsonCount(3, 'data')
                ->assertJsonStructure([
                    'data' => [['id', 'code', 'name', 'icon', 'active', 'createdAt', 'updatedAt']],
                    'meta'
                ]);
        });
        it('lọc theo search khớp code hoặc name', function () {
            AccountType::factory()->create(['code' => 'BANK', 'name' => 'Ngân hàng']);
            AccountType::factory()->create(['code' => 'CASH', 'name' => 'Tiền mặt']);
            $this->getJson('/api/v1/account-types?search=bank')
                ->assertOk()
                ->assertJsonCount(1, 'data')
                ->assertJsonPath('data.0.code', 'BANK');
        });
        it('active=0 chỉ trả về loại đang tắt', function () {
            AccountType::factory()->create(['code' => 'CASH']);
            AccountType::factory()->inactive()->create(['code' => 'OLD']);
            $this->getJson('/api/v1/account-types?active=0')
                ->assertOk()
                ->assertJsonCount(1, 'data')
                ->assertJsonPath('data.0.code', 'OLD');
        });
    });
    describe('POST /api/v1/account-types', function () {
        it('tạo mới, chuẩn hóa code thành chữ hoa và trả về active mặc định', function () {
            $this->postJson('/api/v1/account-types', [
                'code' => ' bank  ',
                'name' => 'Ngân hàng',
                'icon' => 'lankmark'
            ])
            ->assertCreated()
            ->assertJsonPath('code', "BANK")
            ->assertJsonPath('active', true);
        });
        it('không cho trùng code, kể cả khác chữ hoa/thường', function () {
            AccountType::factory()->create(['code' => 'CASH']);
            $this->postJson('/api/v1/account-types', [
                'code' => 'cash',
                'name' => 'cash'
            ])
                ->assertUnprocessable()
                ->assertJsonValidationErrors('code');
        });
        it('báo lỗi validation với dữ liệu không hợp lệ', function (array $payload, string $fieldError) {
            $this->postJson('/api/v1/account-types', $payload)
                ->assertUnprocessable()
                ->assertJsonValidationErrors($fieldError);
        })->with([
            'thiếu code' => [['name' => 'Tiền mặt'], 'code'],
            'thiếu name' => [['code' => 'CASH'], 'name'],
            'code có ký tự đặc biệt' => [['code' => 'CASH!', 'name' => 'Tiền mặt'], 'code'],
            'icon sai định dạng' => [['code' => 'CASH', 'name' => 'Tiền mặt', 'icon' => 'Wallet Icon'], 'icon'],
        ]);
    });
    describe('GET /api/v1/account-types/{id}', function () {
        it('trả về 404 với thông báo tiếng Việt khi không tìm thấy', function () {
            $this->getJson('/api/v1/account-types/999999')
                ->assertNotFound()
                ->assertJsonPath('message', 'Không tìm thấy thông tin loại tài khoản này!');
        });
    });
    describe('PATCH /api/v1/account-types/{id}', function () {
        it ('cập nhật một phần và giữ nguyên các trường còn lại', function () {
            $model = AccountType::factory()->create(['name' => 'Tiền mặt', 'active' => true]);

            $this->patchJson("/api/v1/account-types/".$model->id, ['active' => false])
                ->assertOk()
                ->assertJsonPath('id', $model->id)
                ->assertJsonPath('active', false);

        });
        it ('cho phép giữ nguyên code của chính nó', function () {
            $model = AccountType::factory()->create(['code' => 'CASH', 'name' => 'Tiền mặt', 'active' => true]);
            $this->patchJson("/api/v1/account-types/".$model->id, ['code' => 'cash', 'name' => 'Đổi tên'])
                ->assertOk()
                ->assertJsonPath('code', 'CASH')
                ->assertJsonPath('active', true);
        });
    });
    describe('DELETE /api/v1/account-types/{id}', function () {
        it('xóa loại tài khoản và trả về 204', function () {
            $model = AccountType::factory()->create(['code' => 'CASH', 'name' => 'Tiền mặt', 'active' => true]);
            $this->deleteJson("/api/v1/account-types/".$model->id)->assertNoContent();
            $this->assertDatabaseMissing('account_types', ['id' => $model->id ]);
        });
    });
});
