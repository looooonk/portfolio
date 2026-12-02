export async function fetchPublicActivity(url: string) {
    const response = await fetch(url, {
        headers: { "Accept-Language": "en-US", "User-Agent": "taehoonhwang.net portfolio" },
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
        throw new Error(`${new URL(url).hostname} returned HTTP ${response.status}`);
    }
    return response;
}
