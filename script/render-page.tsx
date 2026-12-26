import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "../client/src/App";

export function renderPage(path: string) {
  return renderToString(<Router ssrPath={path}><App /></Router>);
}
