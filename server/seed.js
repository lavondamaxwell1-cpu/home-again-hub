require("dotenv").config();
const mongoose = require("mongoose");
const Resource = require("./models/Resource");

const resources = [
  {
    name: "Alston Wilkes Society",
    category: "Support & Mentoring",
    description:
      "South Carolina\u2019s oldest reentry nonprofit: transitional housing, employment help, case management, and help getting ID documents.",
    address: "3519 Medical Dr, Columbia, SC 29203",
    phone: "(803) 799-2490",
    website: "https://alstonwilkes.org",
    cost: "Free",
    serves: "Returning citizens, veterans, and families",
  },
  {
    name: "Persevere",
    category: "Jobs & Training",
    description:
      "Technology training and one-on-one support specialists for returning citizens building a new career.",
    website: "https://perseverenow.org",
    cost: "Free",
    serves: "Returning citizens",
  },
  {
    name: "South Carolina Legal Services",
    category: "Legal Help",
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
    description:
      "Legal advocacy and plain-language guides, including an expungement reference guide for clearing old charges.",
    address: "1518 Washington St, Columbia, SC 29201",
    phone: "(803) 779-1113",
    website: "https://scjustice.org",
    cost: "Free",
    serves: "Anyone researching their rights",
  },
  {
    name: "SC Works Midlands",
    category: "Jobs & Training",
    description:
      "State career centers: job search help, training referrals, and federal bonding that encourages employers to hire returning citizens.",
    website: "https://scworks.org",
    cost: "Free",
    serves: "All job seekers",
  },
  {
    name: "SC Dept. of Probation, Parole and Pardon Services",
    category: "Support & Mentoring",
    description:
      "Community supervision and reentry coordination, including the state Second Chance reentry resource guide.",
    website: "https://dppps.sc.gov",
    cost: "Free",
    serves: "People on supervision",
  },
  {
    name: "Benedict College BEST Lives Center",
    category: "Jobs & Training",
    description:
      "Training and industry certifications for returning citizens, including drone pilot licensing.",
    website: "https://benedict.edu",
    cost: "Free",
    serves: "Returning citizens in the Midlands",
  },
  {
    name: "Goodwill Industries of Upstate/Midlands SC",
    category: "Jobs & Training",
    description:
      "Job training, career coaching, and employment at Goodwill stores and partner employers.",
    website: "https://goodwillsc.org",
    cost: "Free",
    serves: "All job seekers",
  },
  {
    name: "The COMET",
    category: "Transportation",
    description:
      "Columbia\u2019s public bus system: routes, schedules, and passes for getting to work, appointments, and supervision visits.",
    website: "https://thecomet.org",
    cost: "Paid",
    serves: "Everyone in the Columbia area",
  },
  {
    name: "Harvest Hope Food Bank",
    category: "Food",
    description:
      "Food assistance and partner pantries across the Midlands for individuals and families.",
    website: "https://harvesthope.org",
    cost: "Free",
    serves: "Anyone facing food insecurity",
  },
  {
    name: "Transitions Homeless Center",
    category: "Housing",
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
    description:
      "Emergency shelter and recovery programs for men in downtown Columbia.",
    address: "1100 Taylor St, Columbia, SC 29201",
    website: "https://olivergospel.org",
    cost: "Free",
    serves: "Men experiencing homelessness",
  },
  {
    name: "SC DMV",
    category: "ID & Documents",
    description:
      "State identification cards and driver\u2019s licenses \u2014 often the first document needed for work and housing.",
    website: "https://scdmvonline.com",
    cost: "Paid",
    serves: "All South Carolina residents",
  },
  {
    name: "SC Thrive",
    category: "Money & Benefits",
    description:
      "Help applying for benefits like SNAP food assistance, Medicaid, and other support programs.",
    website: "https://scthrive.org",
    cost: "Free",
    serves: "South Carolinians applying for benefits",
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
