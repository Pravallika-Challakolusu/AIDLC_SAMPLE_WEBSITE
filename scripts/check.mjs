import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");
const required = ['className="hero-heading"', 'className="hero-cta"', 'className="site-header"', 'className="site-footer"'];

for (const marker of required) {
  if (!source.includes(marker)) {
    throw new Error(`App.jsx is missing ${marker}`);
  }
}

console.log("Lumen page structure is present.");
