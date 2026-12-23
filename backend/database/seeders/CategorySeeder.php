<?php

namespace Database\Seeders;

use App\Enums\CategoryColor;
use App\Models\User;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $user = User::query()->first();
        foreach ($this->appearances() as $type => $categories) {
            foreach ($categories as $name => [$icon, $color]) {
                $user->categories()->updateOrCreate(
                    ['name' => $name, 'type' => $type],
                    ['icon' => $icon, 'color' => $color],
                );
            }
        }
    }


    private function appearances(): array
    {
        return [
            'expense' => [
                'Ăn uống' => ['utensils', CategoryColor::ORANGE],
                'Di chuyển' => ['car', CategoryColor::BLUE],
                'Mua sắm' => ['shopping-cart', CategoryColor::PINK],
                'Hóa đơn & tiện ích' => ['receipt', CategoryColor::AMBER],
                'Nhà ở' => ['house', CategoryColor::INDIGO],
                'Sức khỏe' => ['heart-pulse', CategoryColor::RED],
                'Giáo dục' => ['graduation-cap', CategoryColor::CYAN],
                'Giải trí' => ['clapperboard', CategoryColor::PURPLE],
                'Du lịch' => ['plane', CategoryColor::TEAL],
                'Làm đẹp' => ['sparkles', CategoryColor::PINK],
                'Quà tặng & từ thiện' => ['gift', CategoryColor::LIME],
                'Chi phí gia đình' => ['users', CategoryColor::SLATE],
                'Phí dịch vụ' => ['concierge-bell', CategoryColor::INDIGO],
                'Khác' => ['ellipsis', CategoryColor::SLATE],
            ],
            'income' => [
                'Lương' => ['wallet', CategoryColor::GREEN],
                'Thưởng' => ['award', CategoryColor::AMBER],
                'Làm thêm' => ['briefcase', CategoryColor::BLUE],
                'Kinh doanh' => ['store', CategoryColor::TEAL],
                'Đầu tư' => ['trending-up', CategoryColor::CYAN],
                'Lãi tiết kiệm' => ['piggy-bank', CategoryColor::GREEN],
                'Quà tặng' => ['gift', CategoryColor::PINK],
                'Thu nhập khác' => ['shapes', CategoryColor::SLATE],
            ],
        ];
    }
}
