<?php

namespace App\Support;

use PDOStatement;

/**
 * PDOStatement ghi lại số dòng affected/returned sau mỗi lần execute,
 * để LogSqlQueries có thể hiển thị số dòng cho mọi loại query (select, insert, update, delete).
 */
class SqlTrackingStatement extends PDOStatement
{
    /**
     * Hàng đợi rowCount theo thứ tự execute của các statement trong process hiện tại.
     *
     * @var list<int|null>
     */
    public static array $rowCounts = [];

    /**
     * @param  array<mixed>|null  $params
     */
    public function execute(?array $params = null): bool
    {
        $result = parent::execute($params);

        $count = parent::rowCount();
        self::$rowCounts[] = $count === false ? null : $count;

        return $result;
    }
}
