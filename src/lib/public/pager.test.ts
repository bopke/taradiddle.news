import { describe, expect, it } from "vitest";
import { pagerItems } from "./pager";

describe("pagerItems", () => {
  it("lists every page when there are few", () => {
    expect(pagerItems(1, 1)).toEqual([1]);
    expect(pagerItems(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("collapses the middle around the current page", () => {
    expect(pagerItems(7, 71)).toEqual([1, "gap", 6, 7, 8, "gap", 71]);
  });

  it("collapses only the far side at the edges", () => {
    expect(pagerItems(1, 71)).toEqual([1, 2, "gap", 71]);
    expect(pagerItems(71, 71)).toEqual([1, "gap", 70, 71]);
  });

  it("fills a single skipped page instead of showing a gap", () => {
    expect(pagerItems(4, 71)).toEqual([1, 2, 3, 4, 5, "gap", 71]);
  });
});
