import type { AstroExpressiveCodeOptions } from "astro-expressive-code";
import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
	// ! Please remember to replace the following site property with your own domain, used in astro.config.ts
	url: "https://astro-cactus.chriswilliams.dev/",
	/*
		- Used to construct the meta title property found in src/components/BaseHead.astro L:11
		- The webmanifest name found in astro.config.ts L:42
		- The link value found in src/components/layout/Header.astro L:35
		- In the footer found in src/components/layout/Footer.astro L:12
	*/
	title: "jmessk's Blog",
	// Used as both a meta property (src/components/BaseHead.astro L:31 + L:49) & the generated satori png (src/pages/og-image/[slug].png.ts)
	author: "jmessk",
	// Used as the default description meta property and webmanifest description
	description: "An opinionated starter theme for Astro",
	// HTML lang property, found in src/layouts/Base.astro L:18 & astro.config.ts L:48
	lang: "ja",
	// Meta property, found in src/components/BaseHead.astro L:42
	ogLocale: "ja_JP",
	// Determines whether to show the logo in the templates header
	showLogo: true,
	// Date.prototype.toLocaleDateString() parameters, found in src/utils/date.ts.
	date: {
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
};

// Used to generate links in both the Header & Footer.
export const menuLinks: { path: string; title: string }[] = [
	{
		path: "/",
		title: "Home",
	},
	{
		path: "/posts/",
		title: "Blog",
	},
	{
		path: "/about/",
		title: "About",
	},
];

// https://expressive-code.com/reference/configuration/
const codeBackground = "var(--color-code-tab-background)";

export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	styleOverrides: {
		// Colors and frame treatments adapted from starlight-theme-black (MIT).
		borderRadius: "0.875rem",
		borderColor: "transparent",
		codeBackground,
		codeFontFamily:
			'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
		codeFontSize: "0.875rem",
		codeLineHeight: "1.65",
		codePaddingInline: "1rem",
		gutterBorderWidth: "0px",
		frames: {
			frameBoxShadowCssValue: "none",
			inlineButtonBorderOpacity: "0",
			editorBackground: codeBackground,
			editorTabBarBackground: "var(--color-code-tab-background)",
			editorActiveTabBackground: codeBackground,
			editorActiveTabIndicatorTopColor: "transparent",
			editorTabBarBorderBottomColor: "var(--color-code-separator)",
			editorActiveTabIndicatorBottomColor: "var(--color-code-separator)",
			terminalBackground: codeBackground,
			terminalTitlebarBackground: "var(--color-terminal-header)",
			terminalTitlebarDotsForeground: "var(--color-terminal-dots)",
			terminalTitlebarBorderBottomColor: "transparent",
		},
		textMarkers: {
			markBackground: "var(--color-code-highlight)",
			markBorderColor: "var(--color-code-separator)",
			insBackground: "var(--color-diff-insert)",
			delBackground: "var(--color-diff-delete)",
			insDiffIndicatorColor: "var(--color-diff-insert-indicator)",
			delDiffIndicatorColor: "var(--color-diff-delete-indicator)",
		},
		uiLineHeight: "inherit",
	},
	themes: ["github-dark-default", "github-light-default"],
	themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
	useThemedScrollbars: false,
};
