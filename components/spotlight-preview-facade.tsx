import { ErrorBoundary } from "@/components/error-boundary"
import { NabodigontoMonorepoPreview } from "@/components/previews/nabodigonto-monorepo-preview"
import { InsideJibonPipelinePreview } from "@/components/previews/insidejibon-pipeline-preview"
import { ArvaanaVariantPreview } from "@/components/previews/arvaana-variant-preview"

interface SpotlightPreviewFacadeProps {
  title: string
  category: string
}

/**
 * Renders the interactive architecture preview immediately on first visit.
 * Previously this was a click-to-launch facade for loading-speed reasons;
 * the launch button looked bad, so the preview now loads directly.
 */
export function SpotlightPreviewFacade({ title }: SpotlightPreviewFacadeProps) {
  return (
    <div className="relative">
      <ErrorBoundary
        fallbackTitle={`Unable to load ${title} simulation`}
        fallbackMessage="A network interruption or chunk loading failure prevented the simulation from mounting. You can try reloading it below."
      >
        {title === "Nabodigonto" && <NabodigontoMonorepoPreview />}
        {title === "InsideJibon" && <InsideJibonPipelinePreview />}
        {title === "ARVAANA" && <ArvaanaVariantPreview />}
        {![ "Nabodigonto", "InsideJibon", "ARVAANA" ].includes(title) && (
          <div className="p-8 text-center text-sm font-mono text-[var(--color-muted)]">{title} Preview</div>
        )}
      </ErrorBoundary>
    </div>
  )
}
