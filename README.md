# Demonstarate an issue when an RSC in one route is used along with the useServerFn hook in another route.
[FIXED]

1. ### Install
npm install

2. ### Run in dev mode
npm run dev

3. ### Build for prod
npm run build

4. ### The routes
- /
- /with-rsc : Renders a server component
- /with-sf : With the `useServerFn` hook

5. ### The issue
When running in dev mode the app works as expected without errors.

Build for production (`npm run build`) fails with error:

```
[MISSING_EXPORT] Error: "useServerFn" is not exported by "node_modules/@tanstack/react-start/dist/esm/index.rsc.js".
   ╭─[ src/routes/with-sf.tsx:2:10 ]
   │
 2 │ import { useServerFn } from "@tanstack/react-start";
   │          ─────┬─────  
   │               ╰─────── Missing export
───╯

```
