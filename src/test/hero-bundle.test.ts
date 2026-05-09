import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const read = (rel: string) => readFileSync(resolve(__dirname, "..", rel), "utf8");

describe("hero bundle split", () => {
  it("Hero.tsx does not statically import AntConstellation", () => {
    const src = read("components/landing/Hero.tsx");
    expect(src).not.toMatch(/from\s+["']\.\/AntConstellation["']/);
  });
});
