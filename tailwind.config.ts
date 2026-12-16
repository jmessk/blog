import type { Config } from "tailwindcss";

export default {
	plugins: [require("@tailwindcss/typography")],
	theme: {
		extend: {
			typography: () => ({
				DEFAULT: {
					css: {
						a: {
							textUnderlineOffset: "2px",
							textDecorationColor: "var(--link-underline-color)",
							"&:hover": {
								"@media (hover: hover)": { textDecorationThickness: "2px" },
							},
						},
						blockquote: {
							borderLeftWidth: "0",
						},
						":not(pre) > code": {
							backgroundColor: "var(--color-inline-code-surface)",
							borderRadius: "0.375rem",
							padding: "0.15em 0.35em",
							fontSize: "0.875em",
							fontWeight: "400",
						},
						kbd: {
							backgroundColor: "light-dark(#f5f5f5, #2e2e2e)",
						},
						hr: {
							borderTopStyle: "dashed",
						},
						strong: {
							fontWeight: "700",
						},
						sup: {
							marginInlineStart: "calc(var(--spacing) * 0.5)",
							a: {
								"&:after": {
									content: "']'",
								},
								"&:before": {
									content: "'['",
								},
								"&:hover": {
									"@media (hover: hover)": {
										color: "var(--color-link)",
									},
								},
							},
						},
						'th[align="center"], td[align="center"]': {
							"text-align": "center",
						},
						'th[align="right"], td[align="right"]': {
							"text-align": "right",
						},
						'th[align="left"], td[align="left"]': {
							"text-align": "left",
						},
						".expressive-code, .admonition, .github-card": {
							marginTop: "calc(var(--spacing)*4)",
							marginBottom: "calc(var(--spacing)*4)",
						},
					},
				},
				sm: {
					css: {
						"p, ul, ol, th, td": {
							fontSize: "1rem",
							lineHeight: "1.75",
							"@media (width >= 40rem)": {
								fontSize: "0.9375rem",
							},
						},
						":not(h1, h2, h3, h4, h5, h6) + h2": { marginBlockStart: "3rem" },
						h3: { marginTop: "2rem" },
						":is(h2, h3, h4, hr) + h3": { marginTop: "0.25rem" },
						"li + li": { marginBlockStart: "0.25rem" },
						table: { display: "block", overflowX: "auto" },
						"thead, tbody tr": { borderBottomWidth: "0" },
						tfoot: { borderTopWidth: "0" },
						"th, td": {
							borderBottom: "1px solid var(--tw-prose-th-borders)",
							padding: "0.5rem 1rem",
							verticalAlign: "baseline",
						},
						"th:first-child, td:first-child": { paddingInlineStart: "0" },
						"th:last-child, td:last-child": { paddingInlineEnd: "0" },
					},
				},
			}),
		},
	},
} satisfies Config;
