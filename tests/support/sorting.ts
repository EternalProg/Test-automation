/** Чи впорядковано числа за зростанням або спаданням (нестрого). */
export function isSorted(values: number[], direction: 'asc' | 'desc'): boolean {
  return values.every((value, i) => {
    if (i === 0) return true;
    return direction === 'asc'
      ? values[i - 1] <= value
      : values[i - 1] >= value;
  });
}
