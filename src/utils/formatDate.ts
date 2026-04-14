/**
 * Format a date string like "15 Mar 2026"
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * "Joined 15 Mar 2026"
 */
export function formatJoinedDate(dateStr: string): string {
  return `Joined ${formatDate(dateStr)}`;
}

/**
 * Short month label: "Mar"
 */
export function shortMonth(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', { month: 'short' });
}
