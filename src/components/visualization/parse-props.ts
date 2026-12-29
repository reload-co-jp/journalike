import { z } from "zod"

/** MDX から渡された値を検証し、不備があればビルドを止める */
export const parseProps = <T>(
  component: string,
  schema: z.ZodType<T>,
  props: unknown
): T => {
  const result = schema.safeParse(props)
  if (result.success) return result.data
  throw new Error(
    `<${component}> の指定に問題があります\n${z.prettifyError(result.error)}`
  )
}
