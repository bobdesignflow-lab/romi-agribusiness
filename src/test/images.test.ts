import { describe, expect, it } from "vitest";

import { ALL_PRODUCTS } from "@/lib/catalogue";
import { IMG } from "@/lib/images";

describe("image assets", () => {
  it("resolves every IMG asset to a valid image file and never to JSON or Lovable proxy URLs", () => {
    const entries = Object.entries(IMG);
    expect(entries).toHaveLength(14);

    for (const [key, src] of entries) {
      expect(src, `${key} should be a non-empty string`).toBeTruthy();
      expect(src, `${key} must not reference .json`).not.toMatch(/\.json(?:$|\?)/i);
      expect(src, `${key} must not reference /__l5e/`).not.toMatch(/\/__l5e\//i);
      expect(src, `${key} should reference a valid image extension`).toMatch(
        /\.(?:jpe?g|png|webp|svg)(?:$|\?)/i,
      );
    }
  });

  it("assigns valid image URLs to every catalogue product", () => {
    for (const product of ALL_PRODUCTS) {
      expect(product.image).toMatch(/\.(?:jpe?g|png|webp|svg)(?:$|\?)/i);
      expect(product.image).not.toMatch(/\/__l5e\/|\.json/i);
    }
  });
});
