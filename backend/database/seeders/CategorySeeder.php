<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $user = User::query()->first();
        $categories = [
            'expense' => [
                'Ăn uống',
                'Di chuyển',
                'Mua sắm',
                'Hóa đơn & tiện ích',
                'Nhà ở',
                'Sức khỏe',
                'Giáo dục',
                'Giải trí',
                'Du lịch',
                'Làm đẹp',
                'Quà tặng & từ thiện',
                'Chi phí gia đình',
                'Phí dịch vụ',
                'Khác',
            ],
            'income' => [
                'Lương',
                'Thưởng',
                'Làm thêm',
                'Kinh doanh',
                'Đầu tư',
                'Lãi tiết kiệm',
                'Quà tặng',
                'Thu nhập khác',
            ],
        ];

        foreach ($categories as $type => $names) {
            foreach ($names as $name) {
                $user->categories()->firstOrCreate(compact('name', 'type'), ['active' => true]);
            }
        }
    }
}
