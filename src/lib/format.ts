/** "2026-12-30" → "2026年12月30日"。年月だけの日付も受け付ける */
export const formatDate = (date: string): string => {
  const [year, month, day] = date.split("-").map(Number)
  return [`${year}年`, month && `${month}月`, day && `${day}日`]
    .filter(Boolean)
    .join("")
}

/** 日本時間での今日の日付（YYYY-MM-DD） */
export const todayInJapan = (now: Date = new Date()): string =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(now)

export const formatNumber = (value: number): string =>
  value.toLocaleString("ja-JP", { maximumFractionDigits: 2 })
