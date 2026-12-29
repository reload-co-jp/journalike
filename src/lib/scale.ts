/** 0 から始まる切りのよい目盛りを返す。最後の値が軸の最大値になる */
export const niceTicks = (max: number, count = 4): number[] => {
  if (max <= 0) return [0, 1]
  const rough = max / count
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= rough) ??
    rough
  const ticks = Math.ceil(Number((max / step).toFixed(6)))
  return Array.from({ length: ticks + 1 }, (_, i) =>
    Number((i * step).toPrecision(12))
  )
}
