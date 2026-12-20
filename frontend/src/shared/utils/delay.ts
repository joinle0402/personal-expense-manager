export function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function failAfter(ms: number, message = 'Lỗi giả lập'): Promise<never> {
    await sleep(ms);
    throw new Error(message);
}
