import { describe, test, expect } from "bun:test";
import { readdirSync, readFileSync, existsSync } from "node:fs";

const blogDir = "src/content/blog";

/** Every blog file parses to the frontmatter shape the schema expects. */
describe("blog content", () => {
	const walk = (dir: string): string[] =>
		readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
			e.isDirectory() ? walk(`${dir}/${e.name}`) : e.name.endsWith(".md") ? [`${dir}/${e.name}`] : [],
		);

	const files = walk(blogDir);

	test("has posts", () => {
		expect(files.length).toBeGreaterThan(0);
	});

	for (const file of files) {
		test(`${file} has title + pubDate + draft frontmatter`, () => {
			const src = readFileSync(file, "utf8");
			expect(src.startsWith("---")).toBe(true);
			const fm = src.slice(3, src.indexOf("---", 3));
			expect(fm).toMatch(/title: "/);
			expect(fm).toMatch(/pubDate: \d{4}-\d{2}-\d{2}/);
			expect(fm).toMatch(/draft: (true|false)/);
			// drafts only: nothing publishes without an explicit look
			expect(fm).toMatch(/draft: true/);
		});
	}
});

/** Post-build smoke: the pages that must exist for the site to work. */
describe("dist output", () => {
	const dist = existsSync("dist/index.html");

	test("index exists and renders the hero", () => {
		expect(dist).toBe(true);
		const html = readFileSync("dist/index.html", "utf8");
		expect(html).toContain("Made");
		expect(html).toContain('rel="canonical"');
	});

	test("favicon + robots ship", () => {
		expect(existsSync("dist/favicon.png")).toBe(true);
		expect(existsSync("dist/robots.txt")).toBe(true);
	});
});
