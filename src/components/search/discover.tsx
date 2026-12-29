"use client"

import Link from "next/link"
import { useState } from "react"
import * as styles from "./search.css"

type Question = { slug: string; question: string }

const visibleCount = 3

const shuffle = <T,>(items: T[]): T[] =>
  items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item)

/** 意外な疑問をランダムに紹介する。初期表示は静的 HTML と一致させる */
export const Discover = ({ questions }: { questions: Question[] }) => {
  const [order, setOrder] = useState(questions)
  return (
    <>
      <ul className={styles.discover}>
        {order.slice(0, visibleCount).map(({ slug, question }) => (
          <li key={slug} className={styles.discoverItem}>
            <Link href={`/articles/${slug}/`} className={styles.discoverLink}>
              {question}
              <svg
                width="24"
                height="14"
                viewBox="0 0 24 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M0 7h22M16 1l6 6-6 6" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
      {questions.length > visibleCount && (
        <button
          type="button"
          className={styles.more}
          onClick={() => setOrder(shuffle(order))}
        >
          別の疑問を見る
        </button>
      )}
    </>
  )
}
