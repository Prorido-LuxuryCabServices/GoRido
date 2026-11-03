import fs from 'fs';

// 1. Update Footer.jsx
let footer = fs.readFileSync('./client/src/components/Footer.jsx', 'utf8');

const footerOld = `              <li>
                <Link to="/partner-with-us" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Attach your cab</span>
                </Link>
              </li>`;

const footerNew = `              <li>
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

if (footer.includes(footerOld)) {
  footer = footer.replace(footerOld, footerNew);
  fs.writeFileSync('./client/src/components/Footer.jsx', footer, 'utf8');
  console.log('Footer.jsx updated successfully!');
} else {
  console.error('Footer target not found');
}

// 2. Update Navbar.jsx
let navbar = fs.readFileSync('./client/src/components/Navbar.jsx', 'utf8');

// Desktop dropdown target
const desktopOld = `          <Link
            to="/about"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Building2 size={15} className="text-indigo-600 shrink-0" />
            <span>About GoRido</span>
          </Link>`;

const desktopNew = `          <Link
            to="/about"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Building2 size={15} className="text-indigo-600 shrink-0" />
            <span>About GoRido</span>
          </Link>

          <Link
            to="/partner-with-us"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Car size={15} className="text-amber-600 shrink-0" />
            <div className="flex items-center justify-between w-full">
              <span>Partner with Us (Vendors)</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded border border-amber-200">Supply</span>
            </div>
          </Link>

          <Link
            to="/careers"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Briefcase size={15} className="text-emerald-600 shrink-0" />
            <div className="flex items-center justify-between w-full">
              <span>Careers</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-200">Hiring</span>
            </div>
          </Link>`;

// Mobile menu target
const mobileOld = `            <Link
              to="/about"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Building2 size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">About Us</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Our Story &amp; Trust</span>
              </div>
            </Link>`;

const mobileNew = `            <Link
              to="/about"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Building2 size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">About Us</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Our Story &amp; Trust</span>
              </div>
            </Link>

            <Link
              to="/partner-with-us"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50/40 border border-amber-200/70 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Car size={16} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="block text-xs font-bold text-slate-900">Partner with Us</span>
                  <span className="text-[9px] font-bold px-1 py-0.2 bg-amber-100 text-amber-800 rounded">Vendors</span>
                </div>
                <span className="block text-[10px] text-slate-500 mt-0.5">Fleet &amp; Cab Owners</span>
              </div>
            </Link>

            <Link
              to="/careers"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/40 border border-emerald-200/70 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Briefcase size={16} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="block text-xs font-bold text-slate-900">Careers</span>
                  <span className="text-[9px] font-bold px-1 py-0.2 bg-emerald-100 text-emerald-800 rounded">Hiring</span>
                </div>
                <span className="block text-[10px] text-slate-500 mt-0.5">Join Our Team</span>
              </div>
            </Link>`;

// Normalize CRLF
const normNavbar = navbar.replace(/\r\n/g, '\n');
const normDesktopOld = desktopOld.replace(/\r\n/g, '\n');
const normDesktopNew = desktopNew.replace(/\r\n/g, '\n');
const normMobileOld = mobileOld.replace(/\r\n/g, '\n');
const normMobileNew = mobileNew.replace(/\r\n/g, '\n');

let updatedNav = normNavbar;
if (updatedNav.includes(normDesktopOld)) {
  updatedNav = updatedNav.replace(normDesktopOld, normDesktopNew);
  console.log('Navbar desktop dropdown updated!');
} else {
  console.error('Navbar desktop target not found');
}

if (updatedNav.includes(normMobileOld)) {
  updatedNav = updatedNav.replace(normMobileOld, normMobileNew);
  console.log('Navbar mobile menu updated!');
} else {
  console.error('Navbar mobile target not found');
}

fs.writeFileSync('./client/src/components/Navbar.jsx', updatedNav.replace(/\n/g, '\r\n'), 'utf8');
console.log('Navbar.jsx saved successfully!');

