// Makes the dev portal's playground files run under Vite (WebContainers).
// The dev portal overwrites index.html / index.js / tokenService.js / utils.js
// at runtime with files written for the classic StackBlitz engine, so adapt
// them here instead of changing those templates:
// 1. index.html has no <script> for index.js (the classic engine injected it).
// 2. index.html freezes Object.prototype in an inline script. Module scripts
//    run after inline ones, so the SDK would load into a frozen prototype and
//    crash (mixpanel assigns toString). Re-run the freeze after index.js.
// 3. tokenService.js / utils.js use `module.exports`, which Vite does not
//    convert for local files, so rewrite it to an ES `export`.
const FREEZE = /Object\.freeze\(Object\.prototype\);?/;
const ENTRY =
  '<script type="module" src="/index.js"></script>\n' +
  '<script type="module">Object.freeze(Object.prototype);</script>';

export default {
  plugins: [
    {
      name: 'ts-playground-compat',
      transformIndexHtml(html) {
        if (html.includes('src="/index.js"')) return html;
        return `${html.replace(FREEZE, '')}\n${ENTRY}`;
      },
      transform(code, id) {
        if (id.includes('node_modules') || !id.endsWith('.js')) return null;
        if (!code.includes('module.exports')) return null;
        return code.replace(/module\.exports\s*=\s*\{([^}]*)\};?/, 'export {$1};');
      },
    },
  ],
};
