# TaskBoard

This partial lab project contains a landing page, JavaScript examples, a DOM form, task storage and validation, service checks, and a React task client.

Open the folder in VS Code. Start Live Server on `web/index.html`, then select Add Task. Bootstrap loads from a CDN and requires internet access.

The plain HTML form keeps its changes in memory until refresh. Open `web/service-test.html` through Live Server to see service checks.

## React client

In the VS Code terminal run:

```sh
cd client
npm ci
npm run dev
```

Open the URL printed by Vite. The React client saves tasks in browser localStorage. Use `npm run build` to build it for production.

Login, registration, authentication guards, GitHub board screenshots and a hosted CI run are not included. The client currently allows adding and editing tasks without login.

To inspect the JavaScript examples, open the browser console and run:

```js
const t = await import('./tasks.js');
t.countByPriority(t.tasks);
t.pendingTitles(t.tasks);
await t.loadAsync();
```
