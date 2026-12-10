import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const css = fs.readFileSync(new URL("../src/index.css", import.meta.url), "utf8");
const app = fs.readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");

function getRuleBody(source, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `Expected CSS rule for selector "${selector}"`);
  return match[1];
}

function getDeclaration(ruleBody, property) {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = ruleBody.match(new RegExp(`(?:^|;|\\n)\\s*${escaped}\\s*:\\s*([^;\\n]+)`));
  assert.ok(match, `Expected declaration "${property}" in rule`);
  return match[1].trim();
}

function relativeLuminance(hex) {
  const clean = hex.replace(/^#/, "");
  const [r, g, b] = [0, 2, 4].map((offset) => {
    const channel = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

test("FR1: .hero-cta default background is #dc2626", () => {
  const body = getRuleBody(css, ".hero-cta");
  assert.equal(getDeclaration(body, "background").toLowerCase(), "#dc2626");
});

test("FR2: .hero-cta:hover background is #b91c1c", () => {
  const body = getRuleBody(css, ".hero-cta:hover");
  assert.equal(getDeclaration(body, "background").toLowerCase(), "#b91c1c");
});

test("FR3: --accent remains #0e6b52 in :root and .eyebrow uses color: var(--accent)", () => {
  const rootBody = getRuleBody(css, ":root");
  assert.equal(getDeclaration(rootBody, "--accent").toLowerCase(), "#0e6b52");

  const eyebrowBody = getRuleBody(css, ".eyebrow");
  assert.equal(getDeclaration(eyebrowBody, "color"), "var(--accent)");
});

test("FR4: src/App.jsx keeps hero-cta className, #features href, and 'Learn more' text", () => {
  assert.match(app, /className="hero-cta"/);
  assert.match(app, /href="#features"/);
  assert.match(app, /Learn more/);
});

test("NFR1: label color #f7fff9 meets WCAG 2.1 AA (>= 4.5:1) against #dc2626 and #b91c1c", () => {
  const rootBody = getRuleBody(css, ":root");
  const labelColor = getDeclaration(rootBody, "--accent-ink").toLowerCase();
  assert.equal(labelColor, "#f7fff9");

  const defaultBg = getDeclaration(getRuleBody(css, ".hero-cta"), "background").toLowerCase();
  const hoverBg = getDeclaration(getRuleBody(css, ".hero-cta:hover"), "background").toLowerCase();

  assert.ok(
    contrastRatio(labelColor, defaultBg) >= 4.5,
    `Expected contrast >= 4.5 for ${labelColor} on ${defaultBg}`
  );
  assert.ok(
    contrastRatio(labelColor, hoverBg) >= 4.5,
    `Expected contrast >= 4.5 for ${labelColor} on ${hoverBg}`
  );
});
