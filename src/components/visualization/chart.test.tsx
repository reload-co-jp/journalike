import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Chart } from "./chart"
import { Comparison } from "./comparison"

const data = [
  { label: "2024", value: 648.3 },
  { label: "2025", value: 731 },
]

describe("Chart", () => {
  it.each(["column", "bar", "line"] as const)(
    "%s のすべての値を表でも確認できる",
    (type) => {
      render(<Chart type={type} title="輸出額" unit="億円" data={data} />)
      const table = within(screen.getByRole("table", { hidden: true }))
      expect(table.getByText("648.3")).toBeInTheDocument()
      expect(table.getByText("731")).toBeInTheDocument()
    }
  )

  it("系列数と値の数が合わなければ、原因を示して停止する", () => {
    expect(() =>
      render(<Chart title="t" series={["a", "b"]} data={data} />)
    ).toThrow(/<Chart>.*\n?.*series/)
  })

  it("data にない項目を強調すると停止する", () => {
    expect(() =>
      render(<Chart title="t" data={data} emphasis={["1999"]} />)
    ).toThrow(/1999/)
  })
})

describe("Comparison", () => {
  it("列数と値の数が合わなければ停止する", () => {
    expect(() =>
      render(
        <Comparison
          title="t"
          columns={["a", "b"]}
          rows={[{ label: "r", values: ["1"] }]}
        />
      )
    ).toThrow(/columns/)
  })
})
