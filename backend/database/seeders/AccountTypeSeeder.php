<?php

namespace Database\Seeders;

use App\Models\AccountType;
use Illuminate\Database\Seeder;

class AccountTypeSeeder extends Seeder
{
    public function run(): void
    {
        $accountTypes = [
            ['code' => 'CASH', 'name' => 'Tiền mặt', 'icon' => 'banknote'],
            ['code' => 'BANK_TRANSFER', 'name' => 'Chuyển khoản ngân hàng', 'icon' => 'landmark'],
            ['code' => 'E_WALLET', 'name' => 'Ví điện tử', 'icon' => 'smartphone'],
            ['code' => 'CREDIT_CARD', 'name' => 'Thẻ tín dụng', 'icon' => 'credit-card'],
        ];

        foreach ($accountTypes as $accountType) {
            AccountType::updateOrCreate(
                ['code' => $accountType['code']],
                ['name' => $accountType['name'], 'icon' => $accountType['icon']],
            );
        }
    }
}
