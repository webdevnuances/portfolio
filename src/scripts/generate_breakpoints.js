import fs from "fs";
import { break_points } from "./breakpoints.js";

const scss_content = `$breakpoints: (
${Object.entries(break_points)
	.map(([key, value]) => `  ${key}: ${value}px`)
	.join(",\n")}
);\n`;

fs.writeFileSync("src/styles/_breakpoints.scss", scss_content);
console.log("Sass breakpoints generated!");
