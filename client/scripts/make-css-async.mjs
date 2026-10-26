import fs from 'fs';
import path from 'path';

const distIndexPath = path.resolve('dist/index.html');
if (!fs.existsSync(distIndexPath)) {
  console.error('dist/index.html not found!');
  process.exit(1);
}

let html = fs.readFileSync(distIndexPath, 'utf8');

// 1. Convert stylesheet to non-blocking asynchronous load
const cssLinkRegex = /<link rel="stylesheet" crossorigin href="(\/assets\/index-[^"]+\.css)">/;
const match = html.match(cssLinkRegex);

if (match) {
  const cssHref = match[1];
  const asyncCssTag = `<link rel="preload" as="style" href="${cssHref}">\n    <link rel="stylesheet" href="${cssHref}" media="print" onload="this.media='all'">\n    <noscript><link rel="stylesheet" href="${cssHref}"></noscript>`;
  html = html.replace(cssLinkRegex, asyncCssTag);
  console.log(`✅ Converted ${cssHref} to non-blocking async stylesheet!`);
}

// 2. Add strictly scoped SSR shell styles (NO global utility class overrides)
const scopedShellCss = `
  <style id="ssr-shell-css">
    body{margin:0;background-color:#0B132B;color:#fff;font-family:system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
    #ssr-shell-header{position:fixed;top:0;left:0;right:0;z-index:50;border-bottom:1px solid rgba(191,219,254,0.6);background:linear-gradient(to right,rgba(238,244,255,0.95),rgba(248,250,252,0.95),rgba(238,244,255,0.95));padding:10px 16px;height:56px;box-sizing:border-box}
    #ssr-shell-header img{height:36px;width:auto}
    #ssr-shell-hero{position:relative;background-color:#0B132B;min-height:90vh;display:flex;align-items:center;overflow:hidden;box-sizing:border-box}
    #ssr-shell-hero img.ssr-hero-bg{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;opacity:0.85;z-index:0}
    #ssr-shell-hero .ssr-hero-overlay{position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(to top,#0B132B,rgba(11,19,43,0.5),transparent);z-index:1}
    #ssr-shell-hero .ssr-hero-content{position:relative;z-index:2;max-width:64rem;margin:0 auto;padding:4rem 1.5rem}
  </style>`;

if (!html.includes('id="ssr-shell-css"')) {
  html = html.replace('</head>', `${scopedShellCss}\n  </head>`);
  console.log('✅ Injected scoped shell CSS into dist/index.html');
}

fs.writeFileSync(distIndexPath, html, 'utf8');
console.log('✅ Non-blocking CSS optimization complete!');
