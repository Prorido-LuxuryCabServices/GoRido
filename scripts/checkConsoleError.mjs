import http from 'http';
import { spawn } from 'child_process';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const proc = spawn(edgePath, [
  '--headless',
  '--remote-debugging-port=9222',
  '--disable-gpu',
  'http://localhost:5173/#booking-widget'
]);

setTimeout(async () => {
  try {
    const list = await new Promise((resolve, reject) => {
      http.get('http://127.0.0.1:9222/json/list', res => {
        let d = '';
        res.on('data', c => d += c);
        res.on('end', () => resolve(JSON.parse(d)));
      }).on('error', reject);
    });

    const pageTab = list.find(t => t.url.includes('5173'));
    if (!pageTab) {
      proc.kill();
      process.exit(1);
    }

    const ws = new globalThis.WebSocket(pageTab.webSocketDebuggerUrl);

    ws.onopen = () => {
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
      // Evaluate DOM state
      ws.send(JSON.stringify({
        id: 10,
        method: 'Runtime.evaluate',
        params: {
          expression: `JSON.stringify({
            title: document.title,
            bodyOverflow: document.body.style.overflow,
            scrollY: window.scrollY,
            rootLength: document.getElementById('root') ? document.getElementById('root').innerHTML.length : -1,
            preloaderExists: !!document.getElementById('gorido-preloader') || !!document.querySelector('[key="gorido-preloader"]'),
            bookingWidgetExists: !!document.getElementById('booking-widget'),
            bookingEngineExists: !!document.getElementById('booking-engine'),
            heroExists: !!document.getElementById('hero'),
            storyExists: !!document.getElementById('customer-story'),
            firstElements: Array.from(document.getElementById('root').children).map(c => ({
              tag: c.tagName,
              id: c.id,
              className: c.className.slice(0, 50),
              offsetH: c.offsetHeight,
              offsetW: c.offsetWidth,
              display: window.getComputedStyle(c).display,
              visibility: window.getComputedStyle(c).visibility,
              opacity: window.getComputedStyle(c).opacity
            }))
          })`
        }
      }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === 10) {
        console.log('\n📊 DOM EVALUATION RESULT:');
        console.log(JSON.parse(msg.result.result.value));
      }
    };

    setTimeout(() => {
      ws.close();
      proc.kill();
      process.exit(0);
    }, 4000);

  } catch (err) {
    console.error('Diagnostic error:', err.message);
    proc.kill();
    process.exit(1);
  }
}, 2500);
