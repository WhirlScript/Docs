import { defineConfig } from "vitepress";
import { nav as navEn, sidebar as sidebarEn } from "./locale/en";
import { nav as navZh, sidebar as sidebarZh } from "./locale/zh";
import * as path from "path";

export default defineConfig({
    srcDir: "./pages",

    rewrites: {
        "index.md": "index.md",
        ":file(.*)/index.md": ":file/index.md",
        ":file(.*).md": ":file/index.md"
    },

    locales: {
        root: {
            label: "English",
            lang: "en",
            title: "WhirlsScript",
            titleTemplate: "WhirlScript Docs",
            description: "A next generation script language",
            themeConfig: {
                editLink: {
                    pattern:
                        "https://github.com/WhirlScript/docs/edit/master/:path",
                    text: "Edit this page on GitHub"
                },
                nav: navEn(),
                sidebar: sidebarEn()
            },
            head: [
                ["meta", { name: "og:locale", content: "en" }],
                ["script", { defer: "true", src: "https://analytics.bluemangoo.net/script.js", "data-website-id":"b044d871-16b8-4ab0-a052-22df9af5aa4f" }]
            ]
        },
        zh: {
            label: "简体中文",
            lang: "zh",
            link: "/zh/",
            title: "WhirlsScript",
            titleTemplate: "WhirlScript 文档",
            description: "下一代脚本语言",
            themeConfig: {
                editLink: {
                    pattern:
                        "https://github.com/WhirlScript/docs/edit/master/:path",
                    text: "在 GitHub 上编辑此页"
                },
                nav: navZh(),
                sidebar: sidebarZh()
            },
            head: [["meta", { name: "og:locale", content: "zh" }]]
        }
    },

    srcExclude: [],

    lastUpdated: false,
    cleanUrls: true,

    markdown: {
        math: true,
        languages: [
            {
                id: "whirlscript",
                scopeName: "source.whirlscript",
                displayName: "WhirlScript",
                aliases: ["wrs"],
                path: path.resolve(
                    __dirname,
                    "extension/languages/whirlscript.tmLanguage.json"
                )
            }
        ]
    },

    sitemap: {
        hostname: "https://whirlsctipt.org/"
    },

    /* prettier-ignore */
    head: [
        ["link", { rel: "icon", type: "image/svg+xml", href: "/logo.svg" }],
        ["meta", { name: "theme-color", content: "#4879A8" }],
        ["meta", { name: "og:type", content: "website" }],
        ["meta", { name: "og:site_name", content: "WhirlScript" }]
        // ['meta', { name: 'og:image', content: '' }],
    ],

    themeConfig: {
        logo: { src: "/logo-large.svg", width: 24, height: 24 },

        search: {
            provider: "local"
        },

        socialLinks: [
            { icon: "github", link: "https://github.com/WhirlScript" }
        ],

        footer: {
            message: "Released under the MIT License.",
            copyright: "Copyright © 2024-present Bluemangoo"
        }
    }
});
