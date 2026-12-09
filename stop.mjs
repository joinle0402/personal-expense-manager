// Dừng mọi process đang lắng nghe ở port backend (8000) và frontend (5173).
// Cách dùng: pnpm stop   (hoặc node stop.mjs)
import { execSync, spawnSync } from 'node:child_process';

const PORTS = [8000, 5173];

function findListeningPids(port) {
    if (process.platform === 'win32') {
        const output = execSync('netstat -ano -p TCP', { encoding: 'utf8' });
        const pids = new Set();
        for (const line of output.split(/\r?\n/)) {
            const columns = line.trim().split(/\s+/);
            if (columns.length < 5 || columns[3] !== 'LISTENING') {
                continue;
            }
            if (columns[1].endsWith(`:${port}`)) {
                pids.add(columns[4]);
            }
        }
        return [...pids];
    }

    try {
        const output = execSync(`lsof -ti tcp:${port} -sTCP:LISTEN`, { encoding: 'utf8' });
        return output.split(/\s+/).filter(Boolean);
    } catch {
        return [];
    }
}

function killPid(pid) {
    if (process.platform === 'win32') {
        const result = spawnSync('taskkill', ['/PID', pid, '/T', '/F'], { encoding: 'utf8' });
        return result.status === 0;
    }
    try {
        process.kill(Number(pid), 'SIGTERM');
        return true;
    } catch {
        return false;
    }
}

let killedAny = false;
for (const port of PORTS) {
    const pids = findListeningPids(port);
    if (pids.length === 0) {
        console.log(`[stop] port ${port}: không có process nào đang chạy`);
        continue;
    }
    for (const pid of pids) {
        const killed = killPid(pid);
        killedAny ||= killed;
        console.log(`[stop] port ${port}: ${killed ? 'đã dừng' : 'không dừng được'} PID ${pid}`);
    }
}

if (!killedAny) {
    console.log('[stop] không có gì để dừng');
}
