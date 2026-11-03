import fs from 'fs';

let content = fs.readFileSync('./client/src/pages/PartnerWithUs.jsx', 'utf8');

const target = `      <SEO
        title="Partner With GoRido | Attach Your Cab & Fleet Operator Program"
        description="Attach your commercial car, Innova, Tempo Traveller or bus with GoRido and get outstation and airport trips with the fare shown upfront."
      />`;

const replacement = `      <SEO
        title="Partner With Us (Vendors) | Attach Your Cab & Fleet Operator Program | GoRido"
        description="Attach your commercial car, Innova, Tempo Traveller or bus with GoRido. Vendor and fleet partner onboarding with upfront fares, zero registration fees, and outstation and airport trips."
      />`;

const normContent = content.replace(/\r\n/g, '\n');
const normTarget = target.replace(/\r\n/g, '\n');
const normReplacement = replacement.replace(/\r\n/g, '\n');

if (normContent.includes(normTarget)) {
  const newContent = normContent.replace(normTarget, normReplacement);
  fs.writeFileSync('./client/src/pages/PartnerWithUs.jsx', newContent.replace(/\n/g, '\r\n'), 'utf8');
  console.log('Successfully updated PartnerWithUs.jsx SEO title!');
} else {
  console.error('Target not found in PartnerWithUs.jsx');
}

