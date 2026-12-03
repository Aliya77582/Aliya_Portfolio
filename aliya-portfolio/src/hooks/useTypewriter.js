import { useEffect, useState } from 'react'

export default function useTypewriter(words) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    let delay = deleting ? 40 : 85
    if (!deleting && length === word.length) delay = 1600

    const timer = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true)
      else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else setLength((n) => n + (deleting ? -1 : 1))
    }, delay)

    return () => clearTimeout(timer)
  }, [words, index, length, deleting])

  return words[index % words.length].slice(0, length)
}
