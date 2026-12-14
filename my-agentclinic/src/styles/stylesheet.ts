import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export const stylesheetHref = "/styles/style.css";
export const stylesheetFile = new URL("./style.css", import.meta.url);

export const picoStylesheetHref = "/styles/pico.classless.min.css";
export const picoStylesheetFile = require.resolve("@picocss/pico/css/pico.classless.min.css");
