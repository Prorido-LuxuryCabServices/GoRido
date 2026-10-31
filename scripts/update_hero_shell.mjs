import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const indexPath = path.resolve(__dirname, '../client/index.html');

let html = fs.readFileSync(indexPath, 'utf8');

// The loader block to replace
const startMarker = '<body class="bg-white text-slate-900" style="background-color: #ffffff !important;">';
const endMarker = '<script type="module" src="/src/main.jsx"></script>';

const startIndex = html.indexOf(startMarker);
const endIndex = html.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error("Could not find markers in index.html");
  process.exit(1);
}

const replacement = `<body class="bg-[#0B132B] text-slate-900" style="background-color: #0B132B;">
    <div id="root">
      <!-- Pre-rendered Static Hero Shell for Instant LCP & Zero-Shift React Hydration -->
      <header style="position: fixed; top: 0; left: 0; right: 0; z-index: 50; display: flex; align-items: center; justify-content: space-between; height: 52px; padding: 0 16px; background: rgba(248, 250, 252, 0.95); border-bottom: 1px solid rgba(219, 234, 254, 0.6); box-sizing: border-box;">
        <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
          <a href="/" style="display: flex; align-items: center; text-decoration: none;">
            <img src="/logo.png" alt="GoRido Premium Cabs" width="130" height="40" style="height: 36px; width: auto; object-fit: contain;" />
          </a>
          <div style="display: flex; align-items: center; gap: 8px;">
            <a href="/booking" style="padding: 6px 12px; font-size: 11px; font-weight: 700; color: #334155; background: #F1F5F9; border-radius: 8px; text-decoration: none; font-family: 'Plus Jakarta Sans', system-ui, sans-serif;">Book Cab</a>
            <a href="/login" style="padding: 6px 14px; font-size: 11px; font-weight: 700; color: #ffffff; background: #1D61F2; border-radius: 8px; text-decoration: none; font-family: 'Plus Jakarta Sans', system-ui, sans-serif;">Sign In</a>
          </div>
        </div>
      </header>

      <div style="padding-top: 52px; background-color: #0B132B;">
        <section style="position: relative; height: calc(100vh - 52px); min-height: 520px; background-color: #0B132B; overflow: hidden; display: flex; align-items: flex-end; box-sizing: border-box;">
          <picture style="position: absolute; inset: 0; width: 100%; height: 100%;">
            <source media="(max-width: 767px)" srcset="/story-journey/step1-arrival-mobile.webp" />
            <source media="(min-width: 768px)" srcset="/story-journey/step1-arrival.webp" />
            <img
              src="/story-journey/step1-arrival.webp"
              alt="GoRido Customer Journey"
              style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 35%;"
              fetchpriority="high"
              decoding="async"
              width="1920"
              height="1080"
            />
          </picture>

          <!-- Gradient Overlays matching StoryScroller -->
          <div style="position: absolute; inset: 0; pointer-events: none; z-index: 1;">
            <div style="position: absolute; top: 0; left: 0; right: 0; height: 28%; background: linear-gradient(to bottom, rgba(11, 19, 43, 0.75), transparent);"></div>
            <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 65%; background: linear-gradient(to top, #0B132B, rgba(11, 19, 43, 0.6), transparent);"></div>
            <div style="position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 55%, rgba(7, 13, 31, 0.55));"></div>
          </div>

          <!-- Hero Intro Copy matching StoryScroller -->
          <div style="position: relative; z-index: 2; padding: 0 16px 48px; max-width: 680px; color: #ffffff; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; box-sizing: border-box;">
            <p style="display: flex; align-items: center; gap: 8px; font-family: monospace; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.22em; color: #9CC0FF; margin-bottom: 12px;">
              <span style="display: inline-block; width: 32px; height: 1px; background-color: #4C8DFF;"></span>
              The GoRido journey · 4 chapters
            </p>
            <h1 style="font-size: clamp(32px, 8vw, 64px); font-weight: 800; line-height: 1.05; letter-spacing: -0.02em; color: #ffffff; margin: 0 0 14px; text-shadow: 0 2px 24px rgba(11, 19, 43, 0.55);">
              There And Back, <span style="color: #6FA0FF; white-space: nowrap;">Worry-Free.</span>
            </h1>
            <p style="font-size: 14px; line-height: 1.5; color: rgba(255, 255, 255, 0.8); margin: 0 0 24px; max-width: 480px;">
              One family's day trip from Delhi to Agra and back, with a GoRido cab and driver. Scroll and ride along.
            </p>
            <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap;">
              <a href="#hero" style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; font-size: 14px; font-weight: 700; color: #ffffff; background-color: #1D61F2; border-radius: 9999px; text-decoration: none; box-shadow: 0 12px 30px -8px rgba(29, 97, 242, 0.7);">
                Book a cab
              </a>
              <span style="font-family: monospace; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.2em; color: rgba(255, 255, 255, 0.7);">
                Scroll to start the ride
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
    `;

const updatedHtml = html.slice(0, startIndex) + replacement + html.slice(endIndex);
fs.writeFileSync(indexPath, updatedHtml, 'utf8');
console.log("Successfully updated client/index.html with pre-rendered hero shell!");
