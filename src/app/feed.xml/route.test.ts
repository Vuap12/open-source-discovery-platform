import { describe, expect, it, vi } from "vitest";
import type { Project } from "@/lib/projects";
import { getProjects } from "@/lib/projects";
import { GET } from "./route";

vi.mock("@/lib/projects", () => ({
  getProjects: vi.fn(),
  getProjectPath: (project: Project) => `/projects/${project.slug}`,
}));

const mk = (i: number, over: Partial<Project> = {}): Project => ({
  id: i,
  name: `P${i}`,
  slug: `p-${i}`,
  repoUrl: `https://g.test/${i}`,
  description: "d",
  addedOn: "2026-01-01",
  helpTypes: ["code"],
  topics: ["t"],
  ...over,
});

describe("GET /feed.xml", () => {
  it("escapes fields, keeps order, caps at 20, returns rss xml", async () => {
    vi.mocked(getProjects).mockReturnValue([
      mk(0, { name: `A & <"'`, description: `D & <"'` }),
      ...Array.from({ length: 20 }, (_, i) => mk(i + 1)),
    ]);
    const res = GET();
    expect(res.headers.get("content-type")).toContain("application/rss+xml");
    const xml = await res.text();
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    expect(doc.querySelector("parsererror")).toBeNull();
    const items = [...doc.querySelectorAll("item")];
    expect(items).toHaveLength(20);
    expect(items[0].querySelector("title")?.textContent).toBe(`A & <"'`);
    expect(items[0].querySelector("description")?.textContent).toBe(`D & <"'`);
    const site = "https://open-source-discovery-platform.vercel.app";
    expect(items[0].querySelector("link")?.textContent).toBe(
      `${site}/projects/p-0`,
    );
    expect(items[0].querySelector("guid")?.textContent).toBe(
      `${site}/projects/p-0`,
    );
    expect(items[1].querySelector("link")?.textContent).toBe(
      `${site}/projects/p-1`,
    );
    expect(doc.querySelector("language")?.textContent).toBe("en-gb");
    expect(doc.querySelector("lastBuildDate")?.textContent).toBe(
      new Date("2026-01-01").toUTCString(),
    );
    expect(xml).toContain("&amp;");
    expect(xml).not.toContain(`A & <"'`);
  });
});
