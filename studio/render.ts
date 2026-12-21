import { renderToString } from "react-dom/server";
import { Page } from "./Pages";
import { createElement } from "react";
export function render(path: string) {
  return renderToString(createElement(Page, { path }));
}
