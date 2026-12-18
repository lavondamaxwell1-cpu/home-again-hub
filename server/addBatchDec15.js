// addBatchDec15.js — add-only batch insert for Home Again Hub pending resources
// named by Daniella Dec 15-17, 2026 (13 entries).
// Dec 17: Daniella approved adding Soteria House (corrected, referral-only
// transitional housing) and Christ City of Refuge in Hartsville (the seven-cottage
// community she meant). Turning Point and Faith Home were added Dec 16.
// IMPORTANT: add 'Greenwood' and 'Hartsville' to client/src/data/cities.js and
// update the Welcome count to 107 / 12 cities in the same session, or Faith Home
// and Christ City of Refuge will not be reachable from the city picker.
// Run from the server/ folder:  node addBatchDec15.js
// Safe to re-run: entries that already exist (same name + city) are skipped,
// so saved favorites and accounts are preserved. Nothing is deleted.
// Expected result if run against the current live directory: Added 13, Total 107.
require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('./models/Resource');

const resources = [
{ name: 'Sistercare', category: 'Support & Mentoring', city: 'Columbia', description: 'Free, confidential domestic violence services for survivors and children in the Midlands — 24/7 crisis line, safety planning, emergency shelter, counseling, court advocacy, housing and economic-empowerment support. Serves Richland, Lexington, Kershaw, Fairfield, and Newberry counties. Office: (803) 926-0505.', address: 'P.O. Box 1029, Columbia, SC 29202 (mailing; shelter location is confidential)', phone: '(803) 765-9428', website: 'https://www.sistercare.org', cost: 'Free', serves: 'Domestic violence survivors and their children' },
{ name: 'Jasmine Road', category: 'Housing', city: 'Greenville', description: "South Carolina's first two-year residential program for adult women survivors of sex trafficking, prostitution, and addiction. Safe housing, case management, therapy, and workforce development through Jasmine Kitchen/Boutique. Not emergency shelter; apply online or by email. Residential program questions: (864) 419-8050.", address: 'P.O. Box 25452, Greenville, SC 29616', phone: '(864) 546-5077', website: 'https://www.jasmineroad.org', cost: 'Free (residential program)', serves: 'Adult women survivors of trafficking/exploitation and addiction' },
{ name: 'Recovery Base', category: 'Housing', city: 'Columbia', description: 'SCARR-certified recovery housing with a six-month structured program meeting three times a week — life skills, financial literacy, job/housing application help, peer support. Separate houses for men and women in Cayce, and for veterans in Columbia. Accepts all forms of MAT. Apply online.', address: 'Cayce, SC (men/women) and Columbia, SC (veterans); street addresses not published', phone: '(803) 995-0329', website: 'https://www.myrecoverybase.com', cost: 'Call for fees', serves: 'Men, women, and veterans in recovery' },
{ name: 'Concordance — Greenville-Spartanburg', category: 'Support & Mentoring', city: 'Greenville', description: 'Holistic 18-month reentry program starting before release and continuing after — behavioral health, substance use recovery, education, job training, life skills. Self-referral accepted.', address: '16 Hyland Road, Greenville, SC 29615', phone: '(864) 519-6170', website: 'https://concordance.org', cost: 'Free', serves: 'People returning from incarceration' },
{ name: 'Concordance — North Charleston', category: 'Support & Mentoring', city: 'Charleston', description: 'Holistic 18-month reentry program starting before release and continuing after — behavioral health, substance use recovery, education, job training, life skills. North Charleston center opened September 2, 2026. Self-referral accepted.', address: '2442 Remount Road, Suite 210, North Charleston, SC 29406', phone: '(843) 905-3122', website: 'https://concordance.org', cost: 'Free', serves: 'People returning from incarceration' },
{ name: 'Prisma Health Financial Assistance', category: 'Money & Benefits', city: 'Statewide', description: 'Help paying Prisma Health hospital bills for insured and uninsured patients. At or below 250% of federal poverty guidelines may qualify for full assistance; 251-400% may get a sliding-scale reduction. Apply with the financial assistance application — by mail to Prisma Health, P.O. Box 743904, Atlanta, GA 30374-3904, Attn: Financial Assistance, or return it to a Prisma facility.', address: '', phone: '833-425-0404', website: 'https://prismahealth.org/patients-and-guests/billing-and-insurance/financial-assistance', cost: 'Free to apply', serves: 'Prisma Health patients who cannot pay all or part of their bill' },
{ name: 'WIOA (Workforce Innovation and Opportunity Act) via SC Works', category: 'Jobs & Training', city: 'Statewide', description: 'Federal workforce program run through SC Works centers. Free career planning, funded education and occupational training (tuition/books), on-the-job training, and support services like transportation and childcare help for eligible adults who are unemployed, underemployed, or dislocated workers, and youth 17-24 with barriers to employment. Start by registering at SC Works Online Services, then visit your local SC Works center for an eligibility check.', address: 'SC Works centers statewide', phone: '', website: 'https://www.scworks.org', cost: 'Free', serves: 'Adults 18+ unemployed/underemployed/dislocated workers; youth 17-24 with employment barriers' },
{ name: 'Federal Bonding Program (SC DEW / SC Works)', category: 'Jobs & Training', city: 'Statewide', description: 'Free fidelity insurance for employers who hire people with barriers to employment, including a record of arrest, conviction, imprisonment, parole, or probation. Covers $5,000-$25,000 for the first six months at no cost to the employer or the worker. Job seekers can get a Federal Bonding Voucher from a local SC Works center to show employers; after a firm job offer, the employer emails FederalBonding@dew.sc.gov on the first day of work. Both must be registered in SC Works Online Services.', address: 'SC Works centers statewide', phone: '', website: 'https://dew.sc.gov/federal-bonding-program', cost: 'Free', serves: 'Job seekers with barriers to employment and the employers who hire them' },
{ name: 'Soteria House / Soteria CDC', category: 'Housing', city: 'Greenville', description: 'Faith-based reentry program with two 16-bed transitional homes — Soteria House for women in Greenville and Soteria House for men in Travelers Rest — for people coming home from incarceration. 6-12 month program with housing, education, employment help, life skills, job training, curfews and community service. Entry requires referral from a chaplain/pastor, caseworker/social worker/warden, prison minister/ministry, or parole/probation officer, and applications must be submitted at least 6 months before release. Soteria also operates 18 affordable rentals for graduates and families impacted by the criminal justice system, and is developing a tiny-home community (14 homes planned; first tiny home placed 2026) for graduates.', address: '210 Shaw Street, Greenville, SC 29609 (office/mailing; PO Box 6061, Greenville, SC 29606)', phone: '(864) 272-0681', website: 'https://www.soteriacdc.org/programs', cost: 'Call for program details', serves: 'Men and women reentering society after incarceration (referral required, apply 6+ months before release)' },
{ name: 'The Turning Point of South Carolina — Men\'s Residence', category: 'Housing', city: 'Greenville', description: 'Nonprofit transitional housing for men recovering from alcohol and drug addiction. 175-bed men\'s residence with a phased 12-step program, employment help, job training, case management, clothing, and transportation to and from work. Milestone Houses provide transitional housing for graduates. Call for fees and current openings.', address: '24 Bruce Road, Greenville, SC 29605', phone: '864-299-0090', website: 'https://turningpointofsc.org/', cost: 'Call for fees', serves: 'Men in recovery' },
{ name: 'Faith Home', category: 'Housing', city: 'Greenwood', description: 'Christ-centered residential recovery program in Greenwood serving adult men with substance use issues, with a structured long-term program and a Next Step transitional phase for men who complete the main program. Call for program length, cost, and current openings.', address: '144 Faith Home Road, Greenwood, SC 29649', phone: '864-223-0694', website: 'https://faithhomerecovery.org', cost: 'Call for details', serves: 'Men in recovery' },
{ name: 'Christ City of Refuge', category: 'Housing', city: 'Hartsville', description: 'Faith-based work-based transitional housing in Hartsville for individuals and families overcoming homelessness, addiction, and incarceration. Life Transformation Residential Program: structured, rent-free housing in seven cottages, employment pairing, residents save $300/week of earnings (savings belong to resident), help with transportation, budgeting, ID, and driver\'s license. Also crisis transportation to detox/rehab and shelters. Intake review, may have waiting list. Email: admin@hccor.org.', address: '1930 Long Branch Rd, Hartsville, SC 29550', phone: '(843) 319-8230', website: 'https://hccor.org/', cost: 'Rent-free; residents save $300/week from earnings', serves: 'Individuals/families overcoming homelessness, addiction, incarceration' },
{ name: 'A Second Chance Resource Center Network United', category: 'Support & Mentoring', city: 'Charleston', description: 'Holistic reentry case management for justice-involved individuals and families: workforce/job readiness, job coaching and placement, education, youth mentoring, substance-use prevention/recovery support, transitional housing (Phoenix Transitional House, North Charleston), and one-stop help applying for food stamps, Medicaid, veterans benefits, unemployment, and resumes. Serves Tri-County (Charleston/Berkeley/Dorchester) and Lowcountry; Columbia services at 2611 Grant Street and 4355 Fort Jackson Boulevard, phone (843) 212-3866 or (843) 864-3449.', address: '3255 Landmark Drive, Suite 301, North Charleston, SC 29418; Columbia: 2611 Grant Street, Columbia, SC 29203', phone: '(843) 926-2808', website: 'https://www.ascresource.org', cost: 'Free / call for details', serves: 'Justice-involved individuals and families, at-risk youth/young adults' },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  let added = 0;
  let skipped = 0;
  for (const entry of resources) {
    const existing = await Resource.findOne({ name: entry.name, city: entry.city });
    if (existing) {
      skipped++;
      console.log('Skipped (already exists):', entry.name, '-', entry.city);
    } else {
      await Resource.create(entry);
      added++;
      console.log('Added:', entry.name, '-', entry.city);
    }
  }
  const total = await Resource.countDocuments();
  console.log(`Done. Added: ${added}, Skipped: ${skipped}, Total resources now: ${total}`);
  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error('addBatchDec15 failed:', err.message);
  try { await mongoose.disconnect(); } catch (e) {}
  process.exit(1);
});
