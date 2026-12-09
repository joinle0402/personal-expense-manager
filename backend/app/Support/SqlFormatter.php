<?php

namespace App\Support;

use Doctrine\SqlFormatter\CliHighlighter;
use Doctrine\SqlFormatter\Highlighter;
use Doctrine\SqlFormatter\SqlFormatter as DoctrineSqlFormatter;
use Doctrine\SqlFormatter\Token;

/**
 * Wrapper quanh doctrine/sql-formatter: format SQL xuống dòng theo mệnh đề,
 * viết hoa từ khóa, thụt nội dung 4 spaces, và tô màu ANSI để in ra terminal.
 */
class SqlFormatter
{
    private DoctrineSqlFormatter $formatter;

    public function __construct()
    {
        $this->formatter = new DoctrineSqlFormatter($this->highlighter());
    }

    /**
     * Format và highlight SQL, trả về chuỗi nhiều dòng (đã bỏ khoảng trắng thừa 2 đầu).
     */
    public function format(string $sql): string
    {
        return trim($this->formatter->format($sql, '    '));
    }

    /**
     * Highlighter ANSI: viết hoa reserved keywords trước khi tô màu.
     */
    private function highlighter(): Highlighter
    {
        $cli = new CliHighlighter([
            Highlighter::HIGHLIGHT_QUOTE => "\x1b[32m", // chuỗi '...'
            Highlighter::HIGHLIGHT_BACKTICK_QUOTE => "\x1b[1m", // `bảng` / `cột`
            Highlighter::HIGHLIGHT_RESERVED => "\x1b[1;33m", // từ khóa
            Highlighter::HIGHLIGHT_BOUNDARY => '',
            Highlighter::HIGHLIGHT_NUMBER => "\x1b[36m", // số
            Highlighter::HIGHLIGHT_WORD => '',
            Highlighter::HIGHLIGHT_ERROR => "\x1b[31;1;7m",
            Highlighter::HIGHLIGHT_COMMENT => "\x1b[90m", // comment
            Highlighter::HIGHLIGHT_VARIABLE => "\x1b[31;1m", // placeholder ?
            CliHighlighter::HIGHLIGHT_FUNCTIONS => "\x1b[1;34m", // hàm SQL
        ]);

        return new class($cli) implements Highlighter
        {
            public function __construct(private CliHighlighter $inner) {}

            public function highlightToken(int $type, string $value): string
            {
                if ($this->isReserved($type)) {
                    $value = strtoupper($value);
                }

                return $this->inner->highlightToken($type, $value);
            }

            public function highlightError(string $value): string
            {
                return $this->inner->highlightError($value);
            }

            public function highlightErrorMessage(string $value): string
            {
                return $this->inner->highlightErrorMessage($value);
            }

            public function output(string $string): string
            {
                return $this->inner->output($string);
            }

            private function isReserved(int $type): bool
            {
                return in_array($type, [
                    Token::TOKEN_TYPE_RESERVED,
                    Token::TOKEN_TYPE_RESERVED_TOPLEVEL,
                    Token::TOKEN_TYPE_RESERVED_NEWLINE,
                ], true);
            }
        };
    }
}
