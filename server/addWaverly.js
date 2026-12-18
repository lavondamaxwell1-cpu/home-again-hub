// addWaverly.js — one Statewide Cooperative Health / Waverly entry, approved Dec 18, 2026. No $25 price.
require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('./models/Resource');
const entry = {
  name: 'Cooperative Health / Waverly Family Practice',
  category: 'Health & Recovery',
  city: 'Statewide',
  description: 'Federally Qualified Health Center providing primary care regardless of insurance, with sliding-scale fees based on income. Waverly Family Practice: 1228 Harden St Suite C, Columbia, Mon-Fri 8:30am-4:30pm, appointment required, HIV/STI testing and PrEP listed. Other Cooperative Health locations include Five Points Walk-In Center and Five Points Pediatrics (1228 Harden St, Columbia), Waverly Women\'s Health (2117 Gervais St, Columbia), Eau Claire sites on Monticello Road, Columbia, Cayce/West Columbia Primary Care and Brookland Community Pediatrics in West Columbia, Eastover Family Practice, Hopkins Pediatrics & Family Practice, Pelion Family Practice, Cooperative Health Batesburg-Leesville, Cooperative Health Newberry, and Winnsboro Pediatrics & Family Practice. Call to confirm services, hours, and PrEP availability at your location.',
  address: 'Waverly Family Practice, 1228 Harden Street, Suite C, Columbia, SC 29204; other locations across the Midlands',
  phone: '(803) 748-1181',
  website: 'https://www.ecchc.org/locations/',
  cost: 'Sliding scale based on income; Medicaid accepted',
  serves: 'General public, uninsured and low-income patients, PrEP patients'
};
async function run(){
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await Resource.findOne({name: entry.name, city: entry.city});
  if(existing){ console.log('Skipped (already exists):', entry.name); }
  else { await Resource.create(entry); console.log('Added:', entry.name, '-', entry.city); }
  const total = await Resource.countDocuments();
  console.log(`Done. Total resources now: ${total}`);
  await mongoose.disconnect();
}
run().catch(async(err)=>{console.error('failed:',err.message);try{await mongoose.disconnect();}catch(e){}process.exit(1);});
