import fs from 'fs';

const data = JSON.parse(fs.readFileSync('./scripts/fleet_view_audit_summary.json', 'utf8'));
const { vehicleReports } = data;

console.log('=== FLEET VEHICLES WITH LOW RESOLUTION / UNCLEAR VIEWS ===\n');

const vehiclesWithIssues = [];

for (const v of vehicleReports) {
  const issues = [];
  for (const [viewType, viewData] of Object.entries(v.views)) {
    if (viewData.status === 'PRESENT') {
      // Check criteria
      const isLowRes = viewData.width < 800 || viewData.height < 450;
      const isVeryLowRes = viewData.width < 600 || viewData.height < 350;
      const isTinySize = viewData.sizeKB < 20;

      if (isLowRes || isTinySize) {
        issues.push({
          view: viewType,
          file: viewData.fileName,
          res: `${viewData.width}x${viewData.height}`,
          size: `${viewData.sizeKB}KB`,
          severity: isVeryLowRes || isTinySize ? 'CRITICAL (Very Low)' : 'MODERATE (Sub-HD)'
        });
      }
    }
  }

  if (issues.length > 0) {
    vehiclesWithIssues.push({
      name: v.name,
      category: v.category,
      issues
    });
  }
}

console.log(`Found ${vehiclesWithIssues.length} fleet vehicles with low-res/unclear views:\n`);

vehiclesWithIssues.forEach((v, i) => {
  console.log(`${i + 1}. ${v.name} (${v.category}):`);
  v.issues.forEach(iss => {
    console.log(`   - [${iss.view.toUpperCase()} VIEW]: ${iss.file} (${iss.res}, ${iss.size}) -> ${iss.severity}`);
  });
});

