export interface SliderItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

/**
 * Returns the visual slide index (0..total-1) corresponding to any track index
 * including the trailing clone slide at index `total`.
 */
export function normalizeSlideIndex(trackIndex: number, total: number): number {
  if (total <= 0) return 0;
  return ((trackIndex % total) + total) % total;
}

/**
 * Computes the next track index while walking forward across [0..total]
 * where index `total` is the visual clone of slide 0 for seamless looping.
 */
export function getNextTrackIndex(trackIndex: number, total: number): number {
  if (total <= 0) return 0;
  if (trackIndex >= total) {
    return total;
  }
  return trackIndex + 1;
}

/**
 * Appends a clone of the first slide to enable continuous forward-only wrapping
 * without jumping backward or flashing blank space.
 */
export function buildLoopTrack<T>(items: T[]): T[] {
  if (items.length <= 1) return [...items];
  return [...items, items[0]];
}

/**
 * Formats slide counter text as zero-padded "01 / 05".
 */
export function formatSlideCounter(activeIndex: number, total: number): string {
  const safeTotal = Math.max(total, 0);
  const current = safeTotal === 0 ? 0 : normalizeSlideIndex(activeIndex, safeTotal) + 1;
  return `${String(current).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}
