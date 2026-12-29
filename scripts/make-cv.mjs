// assets/documents/cv.html → public/documents/zain-qasim-cv.pdf (the file behind every "Download CV" button).
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage();
await p.goto(pathToFileURL(path.resolve("assets/documents/cv.html")).href);
await p.pdf({ path: "public/documents/zain-qasim-cv.pdf", preferCSSPageSize: true, printBackground: true, tagged: true });
await b.close();
