import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

// mapFn runs in the browser via toString(), so it must stay self-contained (no imports or closures).
ExternalPlugin.Explorer({
  mapFn: (node) => {
    if (node.isFolder && /^_?index$/i.test(node.displayName ?? "")) {
      // the index entry's own file path keeps the folder's real case; fileSegmentHint can come from a generated lowercase entry
      node.displayName =
        (node as { data?: { filePath?: string } | null }).data?.filePath?.split("/").at(-2) ??
        (node as { fileSegmentHint?: string | null }).fileSegmentHint ??
        node.slugSegment
    }
    return node
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
