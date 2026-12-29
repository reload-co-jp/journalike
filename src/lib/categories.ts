import { getContent } from "./content"
import type { Category } from "./schema"

export const getCategories = (): Category[] => getContent().categories

export const getCategory = (slug: string): Category | undefined =>
  getCategories().find((category) => category.slug === slug)
