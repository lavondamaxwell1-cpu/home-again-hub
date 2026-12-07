require("dotenv").config();
const mongoose = require("mongoose");
const Resource = require("./models/Resource");

const resources = [
  // Statewide — these show under every city
  {
    name: "SC 211",
    category: "Support & Mentoring",
    city: "Statewide",
    description:
      "Free, confidential help 24/7 from United Way: dial 2-1-1 to find local food, housing, utility help, jobs, health care, and more. You can also text your ZIP code to 211-211.",
    phone: "Dial 2-1-1 or 1-866-892-9211",
    website: "https://sc211.org",
    cost: "Free",
    serves: "Everyone in South Carolina",
  },
  {
    name: "SC Works",
    category: "Jobs & Training",
    city: "Statewide",
    description:
      "South Carolina\u2019s career center system: job search help, training referrals, and federal bonding. Centers in every region \u2014 find your local center on the website.",
    website: "https://scworks.org",
    cost: "Free",
    serves: "All job seekers",
  },
  {
    name: "South Carolina Legal Services",
    category: "Legal Help",
    city: "Statewide",
    description:
      "Free civil legal aid, including expungement and pardon help, for people who meet income guidelines.",
    phone: "1-888-346-5592",
    website: "https://sclegal.org",
    cost: "Free",
    serves: "Income-eligible South Carolinians",
  },
  {
    name: "SC Appleseed Legal Justice Center",
    category: "Legal Help",
    city: "Statewide",
    description:
      "Legal advocacy and plain-language guides, including an expungement reference guide for clearing old charges.",
    address: "1518 Washington St, Columbia, SC 29201",
    phone: "(803) 779-1113",
    website: "https://scjustice.org",
    cost: "Free",
    serves: "Anyone researching their rights",
  },
  {
    name: "SC Dept. of Probation, Parole and Pardon Services",
    category: "Support & Mentoring",
    city: "Statewide",
    description:
      "Community supervision and reentry coordination, including the state Second Chance reentry resource guide.",
    website: "https://dppps.sc.gov",
    cost: "Free",
    serves: "People on supervision",
  },
  {
    name: "SC DMV",
    category: "ID & Documents",
    city: "Statewide",
    description:
      "State identification cards and driver\u2019s licenses \u2014 often the first document needed for work and housing. Offices in every county.",
    website: "https://scdmvonline.com",
    cost: "Paid",
    serves: "All South Carolina residents",
  },
  {
    name: "SC Thrive",
    category: "Money & Benefits",
    city: "Statewide",
    description:
      "Help applying for benefits like SNAP food assistance, Medicaid, and other support programs.",
    website: "https://scthrive.org",
    cost: "Free",
    serves: "South Carolinians applying for benefits",
  },
  {
    name: "Persevere",
    category: "Jobs & Training",
    city: "Statewide",
    description:
      "Technology training and one-on-one support specialists for returning citizens building a new career.",
    website: "https://perseverenow.org",
    cost: "Free",
    serves: "Returning citizens",
  },

  // Columbia
  {
    name: "Alston Wilkes Society",
    category: "Support & Mentoring",
    city: "Columbia",
    description:
      "South Carolina\u2019s oldest reentry nonprofit: transitional housing, employment help, case management, and help getting ID documents.",
    address: "3519 Medical Dr, Columbia, SC 29203",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens, veterans, and families",
  },
  {
    name: "SC Works Midlands",
    category: "Jobs & Training",
    city: "Columbia",
    description:
      "The Midlands SC Works centers: job search help, training referrals, and federal bonding that encourages employers to hire returning citizens.",
    website: "https://scworks.org",
    cost: "Free",
    serves: "All job seekers",
  },
  {
    name: "Benedict College BEST Lives Center",
    category: "Jobs & Training",
    city: "Columbia",
    description:
      "Training and industry certifications for returning citizens, including drone pilot licensing.",
    website: "https://benedict.edu",
    cost: "Free",
    serves: "Returning citizens in the Midlands",
  },
  {
    name: "Goodwill Industries of Upstate/Midlands SC",
    category: "Jobs & Training",
    city: "Columbia",
    description:
      "Job training, career coaching, and employment at Goodwill stores and partner employers.",
    website: "https://goodwillsc.org",
    cost: "Free",
    serves: "All job seekers",
  },
  {
    name: "The COMET",
    category: "Transportation",
    city: "Columbia",
    description:
      "Columbia\u2019s public bus system: routes, schedules, and passes for getting to work, appointments, and supervision visits.",
    website: "https://thecomet.org",
    cost: "Paid",
    serves: "Everyone in the Columbia area",
  },
  {
    name: "Harvest Hope Food Bank",
    category: "Food",
    city: "Columbia",
    description:
      "Food assistance and partner pantries across the Midlands for individuals and families.",
    website: "https://harvesthope.org",
    cost: "Free",
    serves: "Anyone facing food insecurity",
  },
  {
    name: "Transitions Homeless Center",
    category: "Housing",
    city: "Columbia",
    description:
      "Day center, meals, case management, and housing programs in downtown Columbia.",
    address: "2025 Main St, Columbia, SC 29201",
    website: "https://transitionssc.org",
    cost: "Free",
    serves: "Adults experiencing homelessness",
  },
  {
    name: "Oliver Gospel Mission",
    category: "Housing",
    city: "Columbia",
    description:
      "Emergency shelter and recovery programs for men in downtown Columbia.",
    address: "1100 Taylor St, Columbia, SC 29201",
    website: "https://olivergospel.org",
    cost: "Free",
    serves: "Men experiencing homelessness",
  },

  // Charleston
  {
    name: "Alston Wilkes Society \u2014 North Charleston",
    category: "Housing",
    city: "Charleston",
    description:
      "Residential reentry center: transitional housing, case management, and employment help for people returning home.",
    address: "3290 Meeting Street Rd, North Charleston, SC 29405",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens",
  },

  // Greenville
  {
    name: "Alston Wilkes Society \u2014 Greenville",
    category: "Housing",
    city: "Greenville",
    description:
      "Residential reentry center: transitional housing, case management, and employment help for people returning home.",
    address: "614 Pendleton St, Greenville, SC 29601",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens",
  },

  // Florence
  {
    name: "Alston Wilkes Society \u2014 Florence",
    category: "Housing",
    city: "Florence",
    description:
      "Residential reentry center: transitional housing, case management, and employment help for people returning home.",
    address: "441 W. Cheves St, Florence, SC 29501",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens",
  },

  // Alston Wilkes community services offices (case management and referrals)
  {
    name: "Alston Wilkes Society \u2014 Rock Hill",
    category: "Support & Mentoring",
    city: "Rock Hill",
    description:
      "Community services office: assessments, case management, service planning, and referrals for justice-involved individuals.",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens and families",
  },
  {
    name: "Alston Wilkes Society \u2014 Sumter",
    category: "Support & Mentoring",
    city: "Sumter",
    description:
      "Community services office: assessments, case management, service planning, and referrals for justice-involved individuals.",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens and families",
  },
  {
    name: "Alston Wilkes Society \u2014 Anderson",
    category: "Support & Mentoring",
    city: "Anderson",
    description:
      "Community services office: assessments, case management, service planning, and referrals for justice-involved individuals.",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens and families",
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Resource.deleteMany({});
    await Resource.insertMany(resources);
    console.log("Seeded", resources.length, "resources");
    process.exit(0);
  })
  .catch((err) => {
    console.log("Seed error:", err);
    process.exit(1);
  });
