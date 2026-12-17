import { describe, expect, it } from "vitest";

import { packageTotal, rupiah, templateCount } from "@/components/landing/content";

describe("isi paket", () => {
  it("berisi 30 template", () => {
    expect(templateCount).toBe(30);
  });

  it("total estimasi nilai paket Rp255.000", () => {
    expect(packageTotal).toBe(255000);
    expect(rupiah(packageTotal)).toBe("Rp255.000");
  });
});
