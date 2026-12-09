// Chạy backend (Laravel) và frontend (Vite) cùng lúc trong một terminal.
// Cách dùng: node start.mjs
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_URL = 'http://localhost:8000';
const ANSI_PATTERN = /\x1b\[[0-9;]*[A-Za-z]/g;
const VITE_LOCAL_PATTERN = /Local:\s+(https?:\/\/\S+)/;

const COLORS = {
    backend: '\x1b[36m',
    frontend: '\x1b[35m',
    dev: '\x1b[33m',
    info: '\x1b[33m',
    reset: '\x1b[0m',
    bold: '\x1b[1m',
    green: '\x1b[32m',
};

const services = [
    {
        name: 'backend',
        cwd: path.join(ROOT, 'backend'),
        command: 'php artisan serve --port=8000',
    },
    {
        name: 'frontend',
        cwd: path.join(ROOT, 'frontend'),
        command: 'pnpm run dev',
    },
];

const children = [];
let frontendUrl = null;
let shuttingDown = false;

function printLine(name, message) {
    process.stdout.write(`${COLORS[name]}[${name}]${COLORS.reset} ${message}\n`);
}

function printFrontendBanner() {
    const line = '='.repeat(60);
    process.stdout.write(
        [
            '',
            `${COLORS.bold}${COLORS.green}${line}${COLORS.reset}`,
            `  Backend : ${BACKEND_URL}`,
            `  Frontend: ${COLORS.bold}${COLORS.green}${frontendUrl}${COLORS.reset}   <- click vào đây`,
            `${COLORS.bold}${COLORS.green}${line}${COLORS.reset}`,
            '',
            '',
        ].join('\n'),
    );
}

function handleLine(name, rawLine) {
    const line = rawLine.replace(ANSI_PATTERN, '');
    if (name === 'frontend' && !frontendUrl) {
        const match = line.match(VITE_LOCAL_PATTERN);
        if (match) {
            frontendUrl = match[1].replace(/\/$/, '');
            printFrontendBanner();
        }
    }
    printLine(name, rawLine);
}

function pipeOutput(stream, name) {
    let buffer = '';
    stream.setEncoding('utf8');
    stream.on('data', (chunk) => {
        const lines = (buffer + chunk).split(/\r?\n/);
        buffer = lines.pop();
        for (const line of lines) {
            handleLine(name, line);
        }
    });
    stream.on('end', () => {
        if (buffer) {
            handleLine(name, buffer);
            buffer = '';
        }
    });
}

function killProcessTree(pid) {
    if (!pid) {
        return;
    }
    if (process.platform === 'win32') {
        spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore' });
        return;
    }
    try {
        process.kill(-pid, 'SIGTERM');
    } catch {
        // Process group đã kết thúc.
    }
}

function shutdown(exitCode) {
    if (shuttingDown) {
        return;
    }
    shuttingDown = true;
    printLine('dev', 'đang dừng các service...');
    for (const child of children) {
        killProcessTree(child.pid);
    }
    process.exit(exitCode);
}

function startService({ name, cwd, command }) {
    const isWindows = process.platform === 'win32';
    const child = spawn(command, {
        cwd,
        shell: true,
        detached: !isWindows,
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    children.push(child);

    pipeOutput(child.stdout, name);
    pipeOutput(child.stderr, name);

    child.on('error', (error) => {
        printLine(name, `không chạy được: ${error.message}`);
        shutdown(1);
    });

    child.on('exit', (code) => {
        if (shuttingDown) {
            return;
        }
        printLine(name, `${COLORS.info}đã dừng (exit code ${code})${COLORS.reset}`);
        shutdown(code ?? 1);
    });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

printLine('dev', 'khởi động backend và frontend...');
for (const service of services) {
    startService(service);
}
