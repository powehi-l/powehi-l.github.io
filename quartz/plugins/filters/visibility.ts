import { QuartzFilterPlugin } from "../types"

export const RemovePrivateAndDrafts: QuartzFilterPlugin<{}> = () => ({
  name: "RemovePrivateAndDrafts",
  shouldPublish(_ctx, [_tree, vfile]) {
    const fm = vfile.data?.frontmatter
    if (!fm) return true
    const isDraft = fm.draft === true || fm.draft === "true"
    const isPrivate = fm.private === true || fm.private === "true"
    const isUnpublished = fm.publish === false || fm.publish === "false"
    return !isDraft && !isPrivate && !isUnpublished
  },
})
