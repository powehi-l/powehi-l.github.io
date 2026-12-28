import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    reflections: "个人感悟",
    notes: "知识总结",
    books: "阅读书架",
    moc: "主题索引",
    posts: "全部文章",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇笔记：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享",
    tagLabel: "标签",
    backToTop: "返回顶部",
    tableOfContents: "本文目录",
    goBack: "返回",
    editPage: "在 GitHub 编辑",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    socialLinks: "社交链接",
    featured: "精选",
    recentPosts: "最近更新",
    allPosts: "查看全部文章",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Powlery's Home",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "包含该标签的所有文章",

    tagsTitle: "标签",
    tagsDesc: "知识库中使用的全部标签。",

    postsTitle: "全部文章",
    postsDesc: "按更新时间倒序排列的所有公开笔记。",

    archivesTitle: "归档",
    archivesDesc: "按年份与月份整理的公开笔记时间线。",

    searchTitle: "搜索",
    searchDesc: "检索站内任意标题、正文或标签…",
  },
  a11y: {
    skipToContent: "跳至正文",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换明暗主题",
    searchPlaceholder: "搜索笔记…",
    noResults: "没有找到相关内容",
    goToPreviousPage: "前往上一页",
    goToNextPage: "前往下一页",
  },
  notFound: {
    title: "404 页面未找到",
    message: "这里暂时没有内容",
    goHome: "返回首页",
  },
} satisfies UIStrings;
