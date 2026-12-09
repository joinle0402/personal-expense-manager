<?php

namespace App\Http\Middleware;

use App\Support\SqlFormatter;
use App\Support\SqlTrackingStatement;
use Closure;
use DateTimeInterface;
use Illuminate\Database\Events\QueryExecuted;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use PDO;
use Symfony\Component\HttpFoundation\Response;

/**
 * Ghi log các câu SQL thực thi trong mỗi request ra terminal (STDOUT),
 * kèm thời gian thực hiện, số dòng affected và SQL đã được format + highlight.
 * Log chỉ in ra màn hình, không ghi vào file log.
 */
class LogSqlQueries
{
    private const RESET = "\x1b[0m";

    private const BOLD = "\x1b[1m";

    private const DIM = "\x1b[2m";

    private const RED = "\x1b[31m";

    private const GREEN = "\x1b[32m";

    private const YELLOW = "\x1b[33m";

    private const MAGENTA = "\x1b[35m";

    private const CYAN = "\x1b[36m";

    private const GRAY = "\x1b[90m";

    /** Ngưỡng (ms) để cảnh báo query chậm. */
    private const SLOW_QUERY_MS = 100;

    /**
     * Các bảng nội bộ của framework, bỏ qua để log không bị nhiễu.
     *
     * @var list<string>
     */
    private const EXCLUDED_TABLES = [
        'sessions', 'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs',
    ];

    /** @var list<array{sql: string, bindings: list<mixed>, time: float, rows: ?int}> */
    protected array $queries = [];

    public function handle(Request $request, Closure $next): Response
    {
        if (! $this->shouldLog()) {
            return $next($request);
        }

        $this->listenForQueries();

        try {
            return $next($request);
        } finally {
            $this->flush($request);
        }
    }

    /**
     * Chỉ log khi chạy ở môi trường local.
     */
    protected function shouldLog(): bool
    {
        return app()->isLocal();
    }

    /**
     * Đăng ký listener thu thập query, và gắn class đếm số dòng affected cho mọi statement.
     */
    protected function listenForQueries(): void
    {
        $this->trackAffectedRows();

        DB::listen(function (QueryExecuted $query): void {
            $rows = array_shift(SqlTrackingStatement::$rowCounts);

            if ($this->isExcludedTable($query->sql)) {
                return;
            }

            $this->queries[] = [
                'sql' => $query->sql,
                'bindings' => $query->bindings,
                'time' => $query->time,
                'rows' => $rows,
            ];
        });
    }

    /**
     * Gắn SqlTrackingStatement làm statement class để bắt rowCount ngay lúc execute,
     * vì insert/update/delete không bắn event StatementPrepared trong Laravel 13.
     */
    protected function trackAffectedRows(): void
    {
        $connection = DB::connection();

        foreach (['getPdo', 'getReadPdo'] as $method) {
            $pdo = $connection->{$method}();

            if ($pdo instanceof PDO) {
                $pdo->setAttribute(PDO::ATTR_STATEMENT_CLASS, [SqlTrackingStatement::class]);
            }
        }
    }

    /**
     * Bỏ qua các query nội bộ của framework (session, cache, queue...).
     */
    protected function isExcludedTable(string $sql): bool
    {
        if (preg_match('/(?:from|join|into|update|table)\s+`?([A-Za-z0-9_]+)`?/i', $sql, $matches) !== 1) {
            return false;
        }

        return in_array(strtolower($matches[1]), self::EXCLUDED_TABLES, true);
    }

    /**
     * In toàn bộ query của request ra terminal.
     */
    protected function flush(Request $request): void
    {
        if ($this->queries === []) {
            return;
        }

        $totalTime = array_sum(array_column($this->queries, 'time'));
        $lines = [
            $this->colorize(self::GRAY, '┌─').' '.
            $this->colorize(self::BOLD.self::CYAN, 'SQL').
            $this->colorize(self::GRAY, ' ─ '.count($this->queries).' queries ─ '.number_format($totalTime, 2).'ms ─ ').
            $this->colorize(self::BOLD, $request->method().' '.$request->getRequestUri()),
        ];

        foreach ($this->queries as $index => $query) {
            $lines = [...$lines, ...$this->renderQuery($index + 1, $query)];
        }

        $lines[] = $this->colorize(self::GRAY, '└─');

        $this->writeToStdout(implode("\n", $lines)."\n");

        $this->queries = [];
    }

    /**
     * Render một query thành các dòng log.
     *
     * @param  array{sql: string, bindings: list<mixed>, time: float, rows: ?int}  $query
     * @return list<string>
     */
    protected function renderQuery(int $index, array $query): array
    {
        $time = number_format($query['time'], 2);
        $timeColor = match (true) {
            $query['time'] >= self::SLOW_QUERY_MS => self::RED,
            $query['time'] >= 20 => self::YELLOW,
            default => self::GREEN,
        };

        if ($query['rows'] === null) {
            $rows = $this->colorize(self::DIM, '? rows');
        } else {
            $unit = $query['rows'] === 1 ? 'row' : 'rows';
            $rows = $this->colorize(self::MAGENTA, $query['rows'].' '.$unit);
        }

        $prefix = $this->colorize(self::GRAY, '│').' '.str_pad("#{$index}", 5).$this->colorize(self::BOLD.$timeColor, $time.'ms').'  '.$rows;

        $sql = app(SqlFormatter::class)->format($this->interpolate($query['sql'], $query['bindings']));
        $sqlLines = explode("\n", $sql);
        $linePrefix = $this->colorize(self::GRAY, '│').' ';

        return [$prefix, ...array_map(fn (string $line): string => $linePrefix.$line, $sqlLines)];
    }

    /**
     * Điền bindings vào các placeholder của SQL.
     *
     * @param  list<mixed>  $bindings
     */
    protected function interpolate(string $sql, array $bindings): string
    {
        if (array_is_list($bindings)) {
            foreach ($bindings as $binding) {
                $value = $this->quote($binding);
                $sql = preg_replace('/\?/', $value, $sql, 1) ?? $sql;
            }

            return $sql;
        }

        foreach ($bindings as $key => $binding) {
            $value = $this->quote($binding);
            $sql = preg_replace('/:'.$key.'\b/', $value, $sql, 1) ?? $sql;
        }

        return $sql;
    }

    /**
     * Chuyển giá trị binding thành chuỗi SQL an toàn để hiển thị.
     */
    protected function quote(mixed $value): string
    {
        if ($value === null) {
            return 'NULL';
        }

        if (is_bool($value)) {
            return $value ? '1' : '0';
        }

        if (is_int($value) || is_float($value)) {
            return (string) $value;
        }

        if ($value instanceof DateTimeInterface) {
            return "'".$value->format('Y-m-d H:i:s')."'";
        }

        return "'".addcslashes((string) $value, "\x00..\x1F\\'")."'";
    }

    /**
     * Bọc một đoạn text bằng mã màu ANSI.
     */
    protected function colorize(string $color, string $text): string
    {
        return $color.$text.self::RESET;
    }

    /**
     * Ghi thẳng ra STDOUT để start.mjs đưa lên terminal chính.
     */
    protected function writeToStdout(string $message): void
    {
        $stream = defined('STDOUT') ? STDOUT : fopen('php://stdout', 'wb');

        if ($stream !== false) {
            fwrite($stream, $message);
        }
    }
}
