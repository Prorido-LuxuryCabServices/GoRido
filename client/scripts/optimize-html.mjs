import fs from 'fs';
import path from 'path';

const distIndexPath = path.resolve('dist/index.html');
if (!fs.existsSync(distIndexPath)) {
  console.error('dist/index.html not found!');
  process.exit(1);
}

let html = fs.readFileSync(distIndexPath, 'utf8');

// 1. Convert render-blocking stylesheet to asynchronous preload with noscript fallback
const cssLinkRegex = /<link rel="stylesheet" crossorigin href="(\/assets\/index-[^"]+\.css)">/;
const match = html.match(cssLinkRegex);

if (match) {
  const cssHref = match[1];
  const asyncCssTag = `<link rel="preload" as="style" href="${cssHref}">\n    <link rel="stylesheet" href="${cssHref}" media="print" onload="this.media='all'">\n    <noscript><link rel="stylesheet" href="${cssHref}"></noscript>`;
  html = html.replace(cssLinkRegex, asyncCssTag);
  console.log(`✅ Converted ${cssHref} to non-blocking async stylesheet!`);
}

// 2. Inline critical CSS for instantaneous shell paint (FCP < 0.8s)
const criticalCss = `
<style id="critical-shell-css">
body{margin:0;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background-color:#0B132B;color:#fff;-webkit-font-smoothing:antialiased}
.fixed{position:fixed}
.top-0{top:0}
.inset-x-0{left:0;right:0}
.z-50{z-index:50}
.px-4{padding-left:1rem;padding-right:1rem}
.py-2\\.5{padding-top:0.625rem;padding-bottom:0.625rem}
.border-b{border-bottom-width:1px}
.border-blue-200\\/60{border-color:rgba(191,219,254,0.6)}
.bg-gradient-to-r{background-image:linear-gradient(to right,#EEF4FF,#F8FAFC,#EEF4FF)}
.w-full{width:100%}
.flex{display:flex}
.items-center{align-items:center}
.justify-between{justify-content:space-between}
.gap-3{gap:0.75rem}
.shrink-0{flex-shrink:0}
.select-none{user-select:none}
.pt-\\[52px\\]{padding-top:52px}
.relative{position:relative}
.bg-\\[\\#0B132B\\]{background-color:#0B132B}
.min-h-\\[90vh\\]{min-height:90vh}
.flex{display:flex}
.overflow-hidden{overflow:hidden}
.absolute{position:absolute}
.inset-0{top:0;right:0;bottom:0;left:0}
.h-full{height:100%}
.object-cover{object-fit:cover}
.opacity-85{opacity:0.85}
.bg-gradient-to-t{background-image:linear-gradient(to top,#0B132B,rgba(11,19,43,0.5),transparent)}
.z-20{z-index:20}
.max-w-5xl{max-width:64rem}
.mx-auto{margin-left:auto;margin-right:auto}
.px-6{padding-left:1.5rem;padding-right:1.5rem}
.py-16{padding-top:4rem;padding-bottom:4rem}
.text-white{color:#fff}
.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace}
.text-xs{font-size:0.75rem;line-height:1rem}
.tracking-widest{letter-spacing:0.1em}
.text-\\[\\#9CC0FF\\]{color:#9CC0FF}
.uppercase{text-transform:uppercase}
.mb-2{margin-bottom:0.5rem}
.text-3xl{font-size:1.875rem;line-height:2.25rem}
.font-extrabold{font-weight:800}
.tracking-tight{letter-spacing:-0.025em}
.leading-tight{line-height:1.25}
.text-\\[\\#6FA0FF\\]{color:#6FA0FF}
.mt-4{margin-top:1rem}
.max-w-xl{max-width:36rem}
.text-sm{font-size:0.875rem;line-height:1.25rem}
.text-white\\/80{color:rgba(255,255,255,0.8)}
.leading-relaxed{line-height:1.625}
.mt-7{margin-top:1.75rem}
.flex-wrap{flex-wrap:wrap}
.gap-4{gap:1rem}
.rounded-full{border-radius:9999px}
.bg-\\[\\#1D61F2\\]{background-color:#1D61F2}
.px-6{padding-left:1.5rem;padding-right:1.5rem}
.py-3{padding-top:0.75rem;padding-bottom:0.75rem}
.font-bold{font-weight:700}
.shadow-\\[0_12px_30px_-8px_rgba\\(29\\,97\\,242\\,0\\.7\\)\\]{box-shadow:0 12px 30px -8px rgba(29,97,242,0.7)}
.rounded-xl{border-radius:0.75rem}
.px-4{padding-left:1rem;padding-right:1rem}
.py-2{padding-top:0.5rem;padding-bottom:0.5rem}
@media (min-width: 640px) {
  .sm\\:pt-\\[58px\\]{padding-top:58px}
  .sm\\:text-5xl{font-size:3rem;line-height:1}
  .sm\\:text-base{font-size:1rem;line-height:1.5rem}
}
@media (min-width: 1024px) {
  .lg\\:pt-\\[62px\\]{padding-top:62px}
  .lg\\:text-6xl{font-size:3.75rem;line-height:1}
}
</style>
`;

if (!html.includes('id="critical-shell-css"')) {
  html = html.replace('</head>', `${criticalCss}\n  </head>`);
  console.log('✅ Inlined critical shell CSS in dist/index.html!');
}

fs.writeFileSync(distIndexPath, html, 'utf8');
console.log('✅ dist/index.html optimization complete!');
