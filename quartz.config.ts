import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Powlery's Home — Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Powlery's Home",
    pageTitleSuffix: " | Powlery's Home",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "zh-CN",
    // 部署到 GitHub Pages 前，请按实际情况改为 `<username>.github.io/<repo-name>` 或你的自定义域名
    baseUrl: "powehi-l.github.io",
    ignorePatterns: [
      "private",
      "private/**",
      "templates",
      "templates/**",
      "inbox",
      "inbox/**",
      ".obsidian",
      ".obsidian/**",
    ],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        // 中文字体不支持 italic，必须显式设置 includeItalic: false，避免生成无效的 Google Fonts URL
        header: { name: "Noto Serif SC", weights: [600, 700], includeItalic: false },
        body: { name: "Noto Sans SC", weights: [400, 500, 700], includeItalic: false },
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#faf8f5",
          lightgray: "#e5e0d7",
          gray: "#a8a298",
          darkgray: "#3f3d38",
          dark: "#24221e",
          secondary: "#2b6e6c",
          tertiary: "#6b9080",
          highlight: "rgba(43, 110, 108, 0.12)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#161618",
          lightgray: "#313138",
          gray: "#6c6a66",
          darkgray: "#d6d4ce",
          dark: "#ededec",
          secondary: "#7cb4b1",
          tertiary: "#9ab8b0",
          highlight: "rgba(124, 180, 177, 0.16)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemovePrivateAndDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // 为加快构建并避免 satori 加载中文字体失败，默认关闭 CustomOgImages
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
