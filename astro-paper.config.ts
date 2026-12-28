import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://powehi-l.github.io/",
    title: "Powlery's Home",
    description: "记录 AI 时代的学习、工具、阅读与个人思考的数字花园",
    author: "Powlery",
    profile: "https://github.com/powehi-l",
    ogImage: "default-og.png",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/powehi-l/powehi-l.github.io/edit/master/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [{ name: "github", url: "https://github.com/powehi-l" }],
  shareLinks: [],
});
