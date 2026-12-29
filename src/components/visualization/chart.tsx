import type { ReactNode } from "react"
import { assignInlineVars } from "@vanilla-extract/dynamic"
import { z } from "zod"
import { formatNumber } from "@/lib/format"
import { niceTicks } from "@/lib/scale"
import { vars } from "@/styles/tokens.css"
import { Figure } from "./figure"
import { parseProps } from "./parse-props"
import * as styles from "./visualization.css"

const value = z.number().nonnegative()

const chartSchema = z
  .strictObject({
    /** column は縦棒、bar は横棒、line は折れ線 */
    type: z.enum(["column", "bar", "line"]).default("column"),
    title: z.string().min(1),
    unit: z.string().optional(),
    note: z.string().optional(),
    /** 系列が2つ以上のときの名前（最大3系列） */
    series: z.array(z.string()).min(1).max(3).optional(),
    data: z
      .array(
        z.strictObject({
          label: z.string(),
          value: z.union([value, z.array(value).min(1)]),
        })
      )
      .min(1),
    /** 指定した項目だけを強調し、残りを薄く表示する */
    emphasis: z.array(z.string()).optional(),
    /** 集計方法が変わった時点など、比較の切れ目を示す */
    breakBefore: z
      .strictObject({ label: z.string(), text: z.string() })
      .optional(),
  })
  .superRefine((chart, ctx) => {
    const labels = chart.data.map((item) => item.label)
    const count = chart.series?.length ?? 1
    chart.data.forEach((item, i) => {
      if ([item.value].flat().length !== count) {
        ctx.addIssue({
          code: "custom",
          path: ["data", i, "value"],
          message: `値の数を series（${count}）と一致させてください`,
        })
      }
    })
    const references = [
      ...(chart.emphasis ?? []),
      ...(chart.breakBefore ? [chart.breakBefore.label] : []),
    ]
    for (const label of references) {
      if (!labels.includes(label)) {
        ctx.addIssue({
          code: "custom",
          message: `"${label}" は data にない項目です`,
        })
      }
    }
  })

export type ChartProps = z.input<typeof chartSchema>
type ChartData = z.output<typeof chartSchema>
type Point = { label: string; values: number[]; subdued: boolean }

/** 複数系列では、色覚特性に配慮して検証済みの3色を固定順で使う */
const palette = ["#257de0", "#f47230", "#00b894"]

const mark = (ratio: number, series: number, count: number) =>
  assignInlineVars({
    [styles.ratio]: String(ratio),
    [styles.seriesColor]: count > 1 ? palette[series] : vars.color.mark,
  })

type PlotProps = { chart: ChartData; points: Point[] }

const Tooltip = ({ chart, point }: { chart: ChartData; point: Point }) => (
  <span className={styles.tooltip}>
    {point.label}
    {point.values.map((v, s) => (
      <span key={s} className={styles.tooltipValue}>
        {chart.series && chart.series.length > 1 && `${chart.series[s]} `}
        {formatNumber(v)}
        {chart.unit}
      </span>
    ))}
  </span>
)

const LinePath = ({
  points,
  series,
  max,
}: {
  points: Point[]
  series: number
  max: number
}) => {
  const coordinates = points.map(
    (point, i) =>
      `${((i + 0.5) / points.length) * 100},${(1 - point.values[series] / max) * 100}`
  )
  return (
    <polyline
      points={coordinates.join(" ")}
      className={styles.linePath}
      style={mark(0, series, points[0].values.length)}
    />
  )
}

/** 縦棒と折れ線。横軸を等間隔の枠に分け、枠全体をホバー領域にする */
const VerticalPlot = ({ chart, points }: PlotProps) => {
  const ticks = niceTicks(Math.max(...points.flatMap((p) => p.values)))
  const max = ticks[ticks.length - 1]
  const count = points[0].values.length
  const breakIndex = points.findIndex(
    (point) => point.label === chart.breakBefore?.label
  )
  // 数値の直書きは最初・最後・強調項目に絞り、残りはツールチップと表に任せる
  const isLabeled = (i: number) =>
    count === 1 &&
    (i === 0 ||
      i === points.length - 1 ||
      Boolean(chart.emphasis?.includes(points[i].label)))

  return (
    <div>
      <div
        className={styles.plot}
        role="img"
        aria-label={`${chart.title}のグラフ。数値は続く表で確認できます`}
      >
        {ticks.slice(1).map((tick) => (
          <div
            key={tick}
            className={styles.gridline}
            style={mark(tick / max, 0, 1)}
          >
            <span className={styles.tick}>{formatNumber(tick)}</span>
          </div>
        ))}
        {chart.breakBefore && breakIndex >= 0 && (
          <div
            className={styles.reference}
            style={mark(breakIndex / points.length, 0, 1)}
          >
            <span className={styles.referenceLabel}>
              {chart.breakBefore.text}
            </span>
          </div>
        )}
        {chart.type === "line" && (
          <svg
            className={styles.lineSvg}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {points[0].values.map((_, s) => (
              <LinePath key={s} points={points} series={s} max={max} />
            ))}
          </svg>
        )}
        <div className={styles.slots}>
          {points.map((point, i) => (
            <div key={point.label} className={styles.slot}>
              {point.values.map((v, s) => (
                <div
                  key={s}
                  className={[
                    chart.type === "line" ? styles.dot : styles.column,
                    point.subdued && styles.subdued,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={mark(v / max, s, count)}
                />
              ))}
              {isLabeled(i) && (
                <span
                  className={styles.valueLabel}
                  style={{
                    bottom: `calc(${(point.values[0] / max) * 100}% + 0.5rem)`,
                  }}
                >
                  {formatNumber(point.values[0])}
                </span>
              )}
              <Tooltip chart={chart} point={point} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.axis} aria-hidden="true">
        {points.map((point) => (
          <span
            key={point.label}
            className={
              points.length > 7
                ? `${styles.axisLabel} ${styles.axisLabelDense}`
                : styles.axisLabel
            }
          >
            {point.label}
          </span>
        ))}
      </div>
    </div>
  )
}

/** 横棒。すべての棒に数値を添えるため、軸は省く */
const HorizontalPlot = ({ points }: PlotProps) => {
  const max = Math.max(...points.flatMap((p) => p.values)) || 1
  return (
    <div className={styles.bars} aria-hidden="true">
      {points.map((point) => (
        <div key={point.label} className={styles.barRow}>
          <span className={styles.barLabel}>{point.label}</span>
          <div className={styles.barTracks}>
            {point.values.map((v, s) => (
              <div key={s} className={styles.barTrack}>
                <div
                  className={
                    point.subdued
                      ? `${styles.bar} ${styles.subdued}`
                      : styles.bar
                  }
                  style={mark(v / max, s, point.values.length)}
                />
                <span className={styles.barValue}>{formatNumber(v)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const DataTable = ({ chart, points }: PlotProps) => (
  <details className={styles.details}>
    <summary className={styles.summary}>数値を表で見る</summary>
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">項目</th>
            {(chart.series ?? [chart.unit ?? "値"]).map((name) => (
              <th key={name} scope="col" className={styles.numeric}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.label}>
              <th scope="row">{point.label}</th>
              {point.values.map((v, s) => (
                <td key={s} className={styles.numeric}>
                  {formatNumber(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </details>
)

export const Chart = ({
  citation,
  ...props
}: ChartProps & { citation?: ReactNode }) => {
  const chart = parseProps("Chart", chartSchema, props)
  const points: Point[] = chart.data.map((item) => ({
    label: item.label,
    values: [item.value].flat(),
    subdued: Boolean(chart.emphasis && !chart.emphasis.includes(item.label)),
  }))
  const Plot = chart.type === "bar" ? HorizontalPlot : VerticalPlot

  return (
    <Figure
      title={chart.title}
      unit={chart.unit}
      note={chart.note}
      citation={citation}
    >
      {chart.series && chart.series.length > 1 && (
        <div className={styles.legend}>
          {chart.series.map((name, s) => (
            <span
              key={name}
              className={styles.legendItem}
              style={mark(0, s, chart.series!.length)}
            >
              {name}
            </span>
          ))}
        </div>
      )}
      <Plot chart={chart} points={points} />
      <DataTable chart={chart} points={points} />
    </Figure>
  )
}
