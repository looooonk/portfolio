import type { CSSProperties } from "react";

export function itemStep(index: number): CSSProperties {
    return { "--item-step": index } as CSSProperties;
}

// Normalized offsets let regular grids and wrapped skill badges use the same wave.
export function gridDelay(x: number, y: number) {
    return 180 * x + 440 * y;
}
