require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('./models/Resource');

const newResources = [
  { name: 'Project Host Soup Kitchen', category: 'Food', city: 'Greenville', description: 'Hot midday meals served Monday to Saturday, plus a Sunday afternoon meal.', address: '525 S Academy St, Greenville, SC', phone: '(864) 235-3403', website: '', cost: 'Free', serves: 'Anyone needing a meal' },
  { name: 'Harvest Hope Food Bank — Greenville', category: 'Food', city: 'Greenville', description: 'Food assistance in the Greenville area through the Harvest Hope Food Bank.', address: '2818 White Horse Rd, Greenville, SC', phone: '(864) 281-3995', website: 'https://www.harvesthope.org', cost: 'Free', serves: 'Anyone needing food help' },
  { name: "Shepherd's Gate (Miracle Hill)", category: 'Housing', city: 'Greenville', description: 'Women-only shelter with meals, healthcare access, laundry, and cold-weather shelter. Intake starts at 2pm.', address: '11 Regency Hill Dr, Greenville, SC', phone: '(864) 268-5589', website: '', cost: 'Free', serves: 'Women' },
  { name: 'Angels Charge Ministry', category: 'Housing', city: 'Spartanburg', description: 'Transitional housing for 12 to 18 months helping women rebuild their lives after incarceration and reenter society successfully.', address: '778 Union St, Spartanburg, SC', phone: '(864) 754-4654', website: '', cost: 'Free', serves: 'Women coming home from incarceration' },
  { name: 'Spartanburg Rescue Mission (Miracle Hill)', category: 'Housing', city: 'Spartanburg', description: 'Emergency shelter for men, women, and mothers with children, with food, clothing, counseling, education, and free medical help.', address: '189 N Forest St, Spartanburg, SC', phone: '(864) 583-1628', website: '', cost: 'Free', serves: 'Anyone needing shelter' },
  { name: 'TOTAL Ministries', category: 'Money & Benefits', city: 'Spartanburg', description: 'Help preventing electric and water shutoffs. Bring photo ID, proof of income, the bill, and Social Security cards for the household.', address: '976 S Pine St, Spartanburg, SC', phone: '(864) 585-9167', website: '', cost: 'Free', serves: 'Spartanburg households behind on utilities' },
  { name: 'Spartanburg Soup Kitchen', category: 'Food', city: 'Spartanburg', description: 'Free lunch served 365 days a year.', address: '136 S Forest St, Spartanburg, SC', phone: '(864) 585-0022', website: '', cost: 'Free', serves: 'Anyone needing a meal' },
  { name: 'SPARTA Bus', category: 'Transportation', city: 'Spartanburg', description: 'Low-cost public bus service across Spartanburg and several destinations outside the city.', address: '100 N Liberty St, Spartanburg, SC', phone: '(864) 562-4287', website: '', cost: 'Paid', serves: 'Anyone needing a ride' },
  { name: "St. Luke's Free Medical Clinic", category: 'Health & Recovery', city: 'Spartanburg', description: 'Free primary medical care, physician-ordered medications, and mental health counseling for uninsured Spartanburg County residents.', address: '162 N Dean St, Spartanburg, SC', phone: '(864) 542-2273', website: '', cost: 'Free', serves: 'Uninsured Spartanburg County residents' },
  { name: 'New Directions of Horry County', category: 'Housing', city: 'Myrtle Beach', description: 'Three shelters with separate facilities for men, women, and families, plus programs that lead toward self-sufficiency.', address: '732 8th Ave N, Myrtle Beach, SC 29577', phone: '(843) 945-4902', website: '', cost: 'Free', serves: 'Men, women, and families needing shelter' },
  { name: 'Community Kitchen of Myrtle Beach', category: 'Food', city: 'Myrtle Beach', description: 'Soup kitchen open 365 days a year.', address: '1411 Mr. Joe White Ave, Myrtle Beach, SC 29577', phone: '(843) 444-9383', website: '', cost: 'Free', serves: 'Anyone needing a meal' },
  { name: 'Helping Hand of Myrtle Beach', category: 'Money & Benefits', city: 'Myrtle Beach', description: 'Help with food, medications, housing, and urgent financial needs.', address: '1411 Mr. Joe White Ave, Unit B, Myrtle Beach, SC 29577', phone: '(843) 448-8451', website: '', cost: 'Free', serves: 'Anyone needing a hand with essentials' },
  { name: 'Coastal Rescue Mission', category: 'Housing', city: 'Myrtle Beach', description: 'Shelter with a food pantry and thrift store.', address: '204 George Bishop Pkwy, Myrtle Beach, SC 29579', phone: '(843) 448-1352', website: '', cost: 'Free', serves: 'Anyone needing shelter or food' },
  { name: 'One80 Place', category: 'Housing', city: 'Charleston', description: 'Shelter and support services helping people end and prevent homelessness in the Charleston area.', address: '35 Walnut St, Charleston, SC', phone: '(843) 723-9477', website: 'https://www.one80place.org', cost: 'Free', serves: 'Anyone experiencing homelessness' },
  { name: 'Neighbors Together', category: 'Food', city: 'Charleston', description: 'Food pantry and soup kitchen, plus help paying rent and utility bills.', address: '3349 Rivers Ave, Charleston, SC', phone: '(843) 747-1788', website: '', cost: 'Free', serves: 'Anyone needing food or bill help' },
  { name: 'Trident United Way — Housing Crisis Hotline', category: 'Support & Mentoring', city: 'Charleston', description: 'Call the housing crisis hotline for help finding shelter and housing support in the Charleston area.', address: '6296 Rivers Ave, Suite 200, Charleston, SC', phone: '(843) 737-8357', website: '', cost: 'Free', serves: 'Anyone facing a housing crisis' },
  { name: "Pilgrims' Inn", category: 'Housing', city: 'Rock Hill', description: 'Shelter for women and children, with daycare available.', address: '236 W Main St, Rock Hill, SC', phone: '(803) 327-3430', website: '', cost: 'Free', serves: 'Women and children' },
  { name: 'Dorothy Day Soup Kitchen', category: 'Food', city: 'Rock Hill', description: 'Hot lunches Monday through Saturday, 11:30am to 12:30pm.', address: '902 Crawford Rd, Rock Hill, SC', phone: '(803) 336-4142', website: '', cost: 'Free', serves: 'Anyone needing a meal' },
  { name: 'H.O.P.E. of Rock Hill', category: 'Money & Benefits', city: 'Rock Hill', description: 'Help with food, medication costs, and utility bills.', address: '411 Park Ave, Rock Hill, SC', phone: '(803) 328-8000', website: '', cost: 'Free', serves: 'Rock Hill households needing essentials' },
  { name: 'Hannah House', category: 'Housing', city: 'Columbia', description: "Women's shelter in Columbia.", address: '1726 Sumter St, Columbia, SC', phone: '(803) 771-4357', website: '', cost: 'Free', serves: 'Women' },
  { name: 'The Family Shelter', category: 'Housing', city: 'Columbia', description: 'Shelter for families in Columbia.', address: '2411 Two Notch Rd, Columbia, SC', phone: '(803) 771-7040', website: '', cost: 'Free', serves: 'Families' }
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  let added = 0;
  let skipped = 0;
  for (const r of newResources) {
    const exists = await Resource.findOne({ name: r.name });
    if (exists) {
      skipped++;
    } else {
      await Resource.create(r);
      added++;
    }
  }
  console.log(`Added ${added}, skipped ${skipped} (already there)`);
  await mongoose.disconnect();
}

run();
