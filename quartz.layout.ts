import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

const explorerConfig = {
  title: "知识目录",
  folderDefaultState: "open" as const,
  folderClickBehavior: "link" as const,
  // 注意：sortFn 会被序列化到浏览器端执行，不能引用外部变量
  sortFn: (a: { isFolder: boolean; slugSegment: string; displayName: string }, b: { isFolder: boolean; slugSegment: string; displayName: string }) => {
    const order: Record<string, number> = {
      reflections: 1,
      books: 2,
      notes: 3,
      moc: 4,
    }
    if (a.isFolder && b.isFolder) {
      const aOrder = order[a.slugSegment] ?? 99
      const bOrder = order[b.slugSegment] ?? 99
      if (aOrder !== bOrder) return aOrder - bOrder
      return a.displayName.localeCompare(b.displayName, "zh-CN", {
        numeric: true,
        sensitivity: "base",
      })
    }
    if (!a.isFolder && !b.isFolder) {
      return a.displayName.localeCompare(b.displayName, "zh-CN", {
        numeric: true,
        sensitivity: "base",
      })
    }
    return a.isFolder ? -1 : 1
  },
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "最近更新",
        limit: 6,
        showTags: true,
        filter: (f) => {
          const slug = f.slug ?? ""
          return slug !== "index" && !slug.endsWith("/index")
        },
      }),
      condition: (page) => page.fileData.slug === "index",
    }),
  ],
  footer: Component.Footer({
    links: {
      首页: "/",
      RSS: "/index.xml",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer(explorerConfig),
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(explorerConfig),
  ],
  right: [],
}
