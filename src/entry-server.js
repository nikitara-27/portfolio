// Server entry, used only at build time by scripts/prerender.mjs to turn each
// route into static HTML. The browser never loads this file.
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export { routeMeta } from './config/routeMeta.js'
export { ROUTES } from './config/routes.js'

export function render(url) {
  return renderToString(createElement(StrictMode, null, createElement(StaticRouter, { location: url }, createElement(App))))
}
