import fs from 'fs';

let content = fs.readFileSync('./client/src/App.jsx', 'utf8');

const importTarget = `const PartnerWithUs = lazy(() => import('./pages/PartnerWithUs'));`;
const importReplacement = `const PartnerWithUs = lazy(() => import('./pages/PartnerWithUs'));
const Careers = lazy(() => import('./pages/Careers'));`;

const routeTarget = `<Route path="/partner" element={<PartnerWithUs />} />`;
const routeReplacement = `<Route path="/partner" element={<PartnerWithUs />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/jobs" element={<Careers />} />`;

if (content.includes(importTarget)) {
  content = content.replace(importTarget, importReplacement);
}
if (content.includes(routeTarget)) {
  content = content.replace(routeTarget, routeReplacement);
}

fs.writeFileSync('./client/src/App.jsx', content, 'utf8');
console.log('App.jsx updated with Careers routes!');

