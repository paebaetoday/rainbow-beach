"use client"

import { useEffect, useState } from "react"

// Renders the current year. The server/build output contains the build year,
// and the browser corrects it on load, so the footer stays current without a redeploy.
export default function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear())

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <span suppressHydrationWarning>{year}</span>
}
