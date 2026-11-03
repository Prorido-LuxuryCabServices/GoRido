import fs from 'fs';

let content = fs.readFileSync('./client/src/data/carViewImages.js', 'utf8');

const target = `// 6. Mercedes EQS S key: DB produces "mercedeseqss", files produce "mercedeseqs"
if (imageGroups['mercedeseqs']) {
  imageGroups['mercedeseqss'] = {
    ...imageGroups['mercedeseqs'],
    ...(imageGroups['mercedeseqss'] || {})
  };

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
}
}`;

const replacement = `// 6. Mercedes EQS S key: DB produces "mercedeseqss", files produce "mercedeseqs"
if (imageGroups['mercedeseqs']) {
  imageGroups['mercedeseqss'] = {
    ...imageGroups['mercedeseqs'],
    ...(imageGroups['mercedeseqss'] || {})
  };
}

// 7. Toyota Urban Cruiser / Crusader aliases (bi-directional sync)
if (imageGroups['toyotaurbancrusader'] || imageGroups['toyotaurbancruiser']) {
  const mergedUrban = {
    ...(imageGroups['toyotaurbancrusader'] || {}),
    ...(imageGroups['toyotaurbancruiser'] || {})
  };
  imageGroups['toyotaurbancruiser'] = mergedUrban;
  imageGroups['toyotaurbancrusader'] = mergedUrban;
}

// 8. MG ZS / ZS EV aliases (bi-directional sync)
if (imageGroups['mgzs'] || imageGroups['mgzsev']) {
  const mergedMG = {
    ...(imageGroups['mgzs'] || {}),
    ...(imageGroups['mgzsev'] || {})
  };
  imageGroups['mgzs'] = mergedMG;
  imageGroups['mgzsev'] = mergedMG;
}

// 9. Mini Cooper Countryman / Countrymen aliases (bi-directional sync)
if (imageGroups['minicoopercountrymen'] || imageGroups['minicoopercountryman']) {
  const mergedCountryman = {
    ...(imageGroups['minicoopercountrymen'] || {}),
    ...(imageGroups['minicoopercountryman'] || {})
  };
  imageGroups['minicoopercountrymen'] = mergedCountryman;
  imageGroups['minicoopercountryman'] = mergedCountryman;
}`;

// Normalize line endings for replacement
const normalizedContent = content.replace(/\r\n/g, '\n');
const normalizedTarget = target.replace(/\r\n/g, '\n');
const normalizedReplacement = replacement.replace(/\r\n/g, '\n');

if (normalizedContent.includes(normalizedTarget)) {
  const newContent = normalizedContent.replace(normalizedTarget, normalizedReplacement);
  // Restore CRLF
  fs.writeFileSync('./client/src/data/carViewImages.js', newContent.replace(/\n/g, '\r\n'), 'utf8');
  console.log('Successfully updated carViewImages.js aliases!');
} else {
  console.error('Target not found in carViewImages.js');
}

