import fs from 'fs';

let footer = fs.readFileSync('./client/src/components/Footer.jsx', 'utf8');

const target = `              <li>
                <Link to="/partner-with-us" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Attach your cab</span>
                </Link>
              </li>`;

const replacement = `              <li>
                <Link to="/partner-with-us" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Partner with Us (Vendors)</span>
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Careers</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-md ml-1">Hiring</span>
                </Link>
              </li>`;

const normFooter = footer.replace(/\r\n/g, '\n');
const normTarget = target.replace(/\r\n/g, '\n');
const normReplacement = replacement.replace(/\r\n/g, '\n');

if (normFooter.includes(normTarget)) {
  const newFooter = normFooter.replace(normTarget, normReplacement);
  fs.writeFileSync('./client/src/components/Footer.jsx', newFooter.replace(/\n/g, '\r\n'), 'utf8');
  console.log('Successfully updated Footer.jsx with Partner & Careers!');
} else {
  console.error('Target not found in Footer.jsx');
}

