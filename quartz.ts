import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

// mapFn runs in the browser via toString(), so it must stay self-contained (no imports or closures).
ExternalPlugin.Explorer({
  mapFn: (node) => {
    if (node.isFolder && /^_?index$/i.test(node.displayName ?? "")) {
      node.displayName =
        (node as { fileSegmentHint?: string | null }).fileSegmentHint ?? node.slugSegment
    }
    return node
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
