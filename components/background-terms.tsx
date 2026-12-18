const SLOTS = [
  { top: "18px", left: "14px" },
  { top: "18px", right: "14px" },
  { top: "38%", left: "10px" },
  { top: "46%", right: "10px" },
  { bottom: "18px", left: "14px" },
  { bottom: "18px", right: "14px" },
  { top: "18px", left: "38%" },
  { bottom: "18px", right: "38%" },
] as const

const HERO_SLOTS = [
  { top: "14px", left: "14px" },
  { top: "14px", left: "30%" },
  { top: "14px", right: "30%" },
  { top: "14px", right: "14px" },
  { top: "42%", left: "10px" },
  { top: "42%", right: "10px" },
  { bottom: "14px", left: "14px" },
  { bottom: "14px", left: "30%" },
  { bottom: "14px", right: "30%" },
  { bottom: "14px", right: "14px" },
] as const

const HERO_TERMS = ["api", "edge", "cloud", "auth", "cache", "node", "sql", "llm", "git", "sync"]

/**
 * Decorative background layer: faint software terms scattered at section
 * edges. Purely visual — hidden from assistive tech and pointer events,
 * and kept out of data/content.json because it is not content.
 */
export function BackgroundTerms({
  terms,
  hero = false,
}: {
  terms?: readonly string[]
  hero?: boolean
}) {
  const words = hero ? HERO_TERMS : (terms ?? [])
  const slots = hero ? HERO_SLOTS : SLOTS

  return (
    <div aria-hidden="true" className="bg-terms">
      {words.slice(0, slots.length).map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={hero ? "bg-term bg-term-hero" : "bg-term"}
          style={slots[i]}
        >
          {word}
        </span>
      ))}
    </div>
  )
}
