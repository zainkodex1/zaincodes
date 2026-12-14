import { describe, expect, it } from "vitest";
import { normalizeShowcaseMode, resolveShowcaseSlides } from "@/lib/showcase";
import { selectFeaturedWork } from "@/lib/project-editorial";

describe("selectFeaturedWork", () => {
  it("keeps Beep first within Kodex and puts future CMS projects in their own groups", () => {
    const groups = selectFeaturedWork([
      { slug: "campus-insight-ii-skans", workContext: "client", isFeatured: 1 },
      { slug: "independent-app", workContext: "personal", isFeatured: 1 },
      { slug: "direct-engagement", workContext: "freelance", isFeatured: 1 },
      { slug: "beep", workContext: "unassigned", isFeatured: 1 },
      { slug: "not-featured", workContext: "personal", isFeatured: 0 },
    ]);
    expect(groups.map(({ id, projects }) => [id, projects.map(({ slug }) => slug)])).toEqual([
      ["kodex", ["beep", "campus-insight-ii-skans"]],
      ["personal", ["independent-app"]],
      ["freelance", ["direct-engagement"]],
    ]);
  });
});

describe("resolveShowcaseSlides", () => {
  const shots = [{ url: "/a.png" }, { url: "/b.png" }, { url: "/c.png" }];

  it("static mode returns only the banner", () => {
    expect(
      resolveShowcaseSlides({
        title: "Demo",
        coverUrl: "/banner.png",
        showcaseMode: "static",
        screenshots: shots,
      }),
    ).toEqual(["/banner.png"]);
  });

  it("slideshow puts banner first then remaining shots", () => {
    expect(
      resolveShowcaseSlides({
        title: "Demo",
        coverUrl: "/banner.png",
        showcaseMode: "slideshow",
        screenshots: shots,
      }),
    ).toEqual(["/banner.png", "/a.png", "/b.png", "/c.png"]);
  });

  it("custom uses explicit order and never invents extras", () => {
    expect(
      resolveShowcaseSlides({
        title: "Demo",
        coverUrl: "/banner.png",
        showcaseMode: "custom",
        showcaseImageOrder: ["/c.png", "/banner.png"],
        screenshots: shots,
      }),
    ).toEqual(["/c.png", "/banner.png"]);
  });

  it("video mode prefers poster then cover", () => {
    expect(
      resolveShowcaseSlides({
        title: "Demo",
        coverUrl: "/banner.png",
        videoPosterUrl: "/poster.png",
        showcaseMode: "video",
        screenshots: shots,
      }),
    ).toEqual(["/poster.png"]);
  });

  it("normalizes unknown modes to static", () => {
    expect(normalizeShowcaseMode("phone")).toBe("static");
    expect(normalizeShowcaseMode("slideshow")).toBe("slideshow");
  });
});
