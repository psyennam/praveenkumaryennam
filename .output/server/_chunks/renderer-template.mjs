import { c as HTTPResponse } from "../_libs/h3.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:http";
import "node:stream";
import "node:stream/promises";
import "node:https";
import "node:http2";
const rendererTemplate = () => new HTTPResponse('<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>Yennam Praveenkumar — Senior Full Stack Developer &amp; SaaS Architect</title>\n    <link rel="icon" href="/praveenkumaryennam/favicon.svg" type="image/svg+xml" />\n    <script type="module" crossorigin src="/praveenkumaryennam/assets/index-DBB-wUW0.js"><\/script>\n  </head>\n  <body>\n    <div id="root"></div>\n  </body>\n</html>\n', { headers: { "content-type": "text/html; charset=utf-8" } });
function renderIndexHTML(event) {
  return rendererTemplate(event.req);
}
export {
  renderIndexHTML as default
};
