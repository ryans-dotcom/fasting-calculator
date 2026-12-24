// Rebuilds the two helpers the uploader uses to turn a pasted React component into a web page.
//   node scripts/build-vendor.mjs   (only needed after changing their versions in package.json)
import { build } from 'esbuild'

const shared = { bundle: true, minify: true, format: 'esm', target: 'es2020', legalComments: 'inline', define: { 'process.env.NODE_ENV': '"production"' } }

// Turns JSX and TypeScript into plain JavaScript, in the creator's own browser.
await build({ ...shared, stdin: { contents: "export { transform } from 'sucrase'", resolveDir: '.' }, outfile: 'public/vendor/sucrase.js' })

// React in one file, copied into the game itself so it never depends on another website.
await build({
  ...shared,
  outfile: 'public/vendor/react.js',
  stdin: {
    resolveDir: '.',
    contents: `
      import * as R from 'react'
      import * as D from 'react-dom'
      import { jsx, jsxs } from 'react/jsx-runtime'
      import { createRoot, hydrateRoot } from 'react-dom/client'
      export { jsx, jsxs, createRoot, hydrateRoot }
      export const { createPortal, flushSync, render } = D.default ?? D
      export const { Children, Component, Fragment, Profiler, PureComponent, StrictMode, Suspense, cloneElement, createContext, createElement, createRef,
        forwardRef, isValidElement, lazy, memo, startTransition, useCallback, useContext, useDebugValue, useDeferredValue, useEffect, useId, useImperativeHandle,
        useInsertionEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, useTransition, version } = R.default ?? R
      export default { ...(R.default ?? R), ...(D.default ?? D), createRoot, hydrateRoot }
    `,
  },
})
console.log('Built public/vendor/sucrase.js and public/vendor/react.js')
