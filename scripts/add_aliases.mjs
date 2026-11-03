import fs from 'fs';

let code = fs.readFileSync('./client/src/data/carViewImages.js', 'utf8');

const target = "if (imageGroups['mercedeseqs']) {";
const idx = code.indexOf(target);
if (idx !== -1) {
  const closeIdx = code.indexOf('};', idx);
  if (closeIdx !== -1) {
    const addition = `

// 7. Toyota Urban Cruiser / Crusader alias
if (imageGroups['toyotaurbancrusader']) {
  imageGroups['toyotaurbancruiser'] = {
    ...imageGroups['toyotaurbancrusader'],
    ...(imageGroups['toyotaurbancruiser'] || {})
  };
}

// 8. MG ZS / ZS EV alias
if (imageGroups['mgzs']) {
  imageGroups['mgzsev'] = {
    ...imageGroups['mgzs'],
    ...(imageGroups['mgzsev'] || {})
  };
}`;
    code = code.slice(0, closeIdx + 2) + addition + code.slice(closeIdx + 2);
    fs.writeFileSync('./client/src/data/carViewImages.js', code);
    console.log('Successfully added aliases to carViewImages.js!');
  }
}

