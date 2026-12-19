export function joinpath(...segments: string[]) {
    return segments
        .map((segment) => String(segment)?.replace(/^\/+|\/+$/g, ''))
        .filter(Boolean)
        .join('/');
}
