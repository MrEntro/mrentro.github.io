import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { ThemeToggleButton } from "./ThemeToggle"
import { loadFace } from "../util/face"

interface Options {
  /** Hidden site: a big "?" instead of the handle, no status line. */
  hidden?: boolean
}

/** `~ $ whoami` → the first word (the "path") in the accent, the rest as typed. */
function Prompt({ text }: { text: string }) {
  const [head, ...rest] = text.split(" ")
  return (
    <p class="t-prompt">
      <span>{head}</span> {rest.join(" ")}
    </p>
  )
}

/**
 * Launch-mode home page: handle, tagline, status (or a "?" when the site is hidden).
 * Text and look come from Studio → Live Site → Teaser (`content/face.json` `teaser`);
 * without it the defaults reproduce the original teaser. Class names only (strict CSP).
 */
export default ((opts?: Options) => {
  const Teaser: QuartzComponent = () => {
    const t = loadFace().teaser
    // defaults add no class, so the original teaser renders byte for byte
    const cls = [
      "signal",
      t.align === "left" ? "align-left" : "",
      t.grid ? "" : "no-grid",
      t.size === "medium" ? "" : `size-${t.size}`,
    ]
      .filter(Boolean)
      .join(" ")
    const cursor = t.cursor && <span class="cursor" aria-hidden="true"></span>
    if (opts?.hidden)
      return (
        <div class={cls}>
          <ThemeToggleButton extraClass="corner" />
          <div class="box">
            {t.hiddenKicker && <Prompt text={t.hiddenKicker} />}
            <h1 class="t-name t-unknown" aria-label="Nothing here">
              <span class="q">?</span>
              {cursor}
            </h1>
            <p class="t-line">{t.hiddenText}</p>
          </div>
        </div>
      )
    return (
      <div class={cls}>
        <ThemeToggleButton extraClass="corner" />
        <div class="box">
          {t.kicker && <Prompt text={t.kicker} />}
          <h1 class="t-name">
            {t.name[0]}
            <b>{t.name[1]}</b>
            {cursor}
          </h1>
          {t.tagline && <p class="t-line">{t.tagline}</p>}
          {t.status && (
            <p class="t-meta">
              status: <i>{t.status}</i>
            </p>
          )}
        </div>
      </div>
    )
  }
  return Teaser
}) satisfies QuartzComponentConstructor<Options>
