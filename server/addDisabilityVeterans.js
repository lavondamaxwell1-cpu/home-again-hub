require('dotenv').config();
const mongoose=require('mongoose');
const Resource=require('./models/Resource');
const resources=[
  {
    "name": "Social Security Disability Insurance (SSDI)",
    "category": "Money & Benefits",
    "city": "Statewide",
    "description": "Monthly benefits if you worked and paid into Social Security and now have a condition expected to last at least a year or result in death that prevents substantial work. Apply online or call for appointment; processing takes months. After incarceration: SSDI suspended if confined more than 30 continuous days; not automatic after release \u2014 contact SSA with proof of release for reinstatement starting month after release month. Prerelease agreement may let you apply months before release.",
    "address": "Statewide \u2014 online/phone, local SSA offices via locator",
    "phone": "1-800-772-1213 (TTY 1-800-325-0778), Mon-Fri 8am-7pm",
    "website": "https://www.ssa.gov/disability/disability.html",
    "cost": "Free to apply",
    "serves": "Adults with qualifying disability and enough work credits, including returning citizens"
  },
  {
    "name": "Supplemental Security Income (SSI)",
    "category": "Money & Benefits",
    "city": "Statewide",
    "description": "Monthly payments for people 65+, blind, or disabled with little/no income and limited resources; work history not required. Some can apply online, otherwise call SSA. After incarceration: SSI stops in prison, can restart month of release if you contact SSA with release documents; confinement 12+ consecutive months terminates eligibility \u2014 file new application after release. SSI often helps Medicaid eligibility.",
    "address": "Statewide \u2014 online/phone, local SSA offices",
    "phone": "1-800-772-1213 (TTY 1-800-325-0778)",
    "website": "https://www.ssa.gov/applyfordisability/index.htm?tl=1",
    "cost": "Free to apply",
    "serves": "People 65+, blind, or disabled with limited income/resources"
  },
  {
    "name": "South Carolina Vocational Rehabilitation Department (SCVRD)",
    "category": "Jobs & Training",
    "city": "Statewide",
    "description": "Helps eligible South Carolinians with disabilities get, keep, or return to competitive employment: counseling, evaluation, job training/placement, retention help, customized employment plan. Contact local VR office, schedule counselor appointment.",
    "address": "State Office 1410 Boston Avenue, West Columbia, SC 29171; local offices statewide",
    "phone": "803-896-6500; toll-free 800-832-7526",
    "website": "https://www.scvrd.net/160/For-Individuals-Getting-Started-with-VR",
    "cost": "No fee stated to apply; ask about cost-sharing",
    "serves": "SC residents with disabilities affecting employment"
  },
  {
    "name": "South Carolina Commission for the Blind (SCCB)",
    "category": "Jobs & Training",
    "city": "Statewide",
    "description": "Vocational rehabilitation, independent-living/blindness skills, rehab technology, Older Blind 55+, youth services, prevention help, Business Enterprise Program for blind/low-vision residents. Offices Charleston, Clemson, Columbia, Conway, Florence, Greenville, Greenwood, Orangeburg, Rock Hill, Walterboro.",
    "address": "1430 Confederate Avenue, Columbia, SC 29201",
    "phone": "888-335-5951; 803-898-8731",
    "website": "https://www.sccb.sc.gov/services/",
    "cost": "Call to confirm; prevention help has financial-need rules",
    "serves": "Blind/low-vision SC residents, all ages"
  },
  {
    "name": "Palmetto ABLE Savings Program (STABLE Account)",
    "category": "Money & Benefits",
    "city": "Statewide",
    "description": "Tax-advantaged savings for disability expenses (housing, transport, assistive tech, health, training) without jeopardizing SSI/Medicaid within limits. Open online, family/friends can contribute, SC tax deduction.",
    "address": "Statewide online, SC State Treasurer, Columbia",
    "phone": "1-800-439-1653, Mon-Fri 9am-8pm ET",
    "website": "https://palmettoable.com/how-it-works",
    "cost": "$25 minimum initial deposit; $0 maintenance for SC residents plus asset fee; $20,000 yearly max",
    "serves": "SC residents, disability began before age 46, SSI/SSDI eligible or physician diagnosis"
  },
  {
    "name": "Healthy Connections Medicaid \u2014 Aged, Blind or Disabled & Working Disabled",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "SC Medicaid disability pathways: Aged/Blind/Disabled (65+, blind, or disabled, income at/below 100% FPL) and Working Disabled (under 65, totally/permanently disabled, working, family income below 250% FPL). Full Medicaid benefits. Apply online, county office, mail, or call; SC Thrive can help. Reapply/contact promptly after release.",
    "address": "SCDHHS-Central Mail, P.O. Box 100101, Columbia, SC 29202-3101; county offices statewide",
    "phone": "(888) 549-0820, Mon-Fri 8am-6pm",
    "website": "https://scdhhs.gov/members/program-eligibility-and-income-limits",
    "cost": "Free to apply",
    "serves": "65+, blind, or disabled SC residents meeting income/resource rules, including working disabled"
  },
  {
    "name": "Ticket to Work \u2014 Social Security Administration",
    "category": "Jobs & Training",
    "city": "Statewide",
    "description": "Free voluntary program for SSDI/SSI recipients 18-64 who want to work: career counseling, VR, job placement, training, benefits counseling via Employment Networks or SCVRD/SCCB.",
    "address": "Statewide phone/online",
    "phone": "1-866-968-7842 (TTY 1-866-833-2967), Mon-Fri 8am-8pm ET",
    "website": "https://choosework.ssa.gov/library/choosing-the-right-employment-network-for-you",
    "cost": "Free",
    "serves": "SSDI/SSI recipients 18-64 who want to work"
  },
  {
    "name": "South Carolina Assistive Technology Program (SCATP)",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "Try assistive technology before buying: free device demonstrations by appointment, free 2-4 week device loans (shipped statewide), trainings, AT Exchange, free used equipment reuse. No income/age/disability-type limits. Does not sell devices.",
    "address": "Midlands Center, Poplar Building, 8301 Farrow Road, Columbia, SC 29203; statewide services",
    "phone": "803-935-5263",
    "website": "https://sc.edu/study/colleges_schools/medicine/centers_and_institutes_new/center_for_disability_resources/assistive_technology/about/index.php",
    "cost": "Free demos, loans, reuse equipment",
    "serves": "South Carolinians with any disability, families, providers"
  },
  {
    "name": "Able South Carolina (Center for Independent Living)",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "Disability-led Center for Independent Living: information/referral, independent-living skills, peer support, advocacy, housing transition help, employment/benefits support, youth transition. Core services 23 Midlands/Upstate counties; many programs statewide \u2014 call for referral if outside core area.",
    "address": "720 Gracern Rd Suite 106, Columbia, SC 29210; Greenville 135 Edinburgh Ct Suite 101, Greenville, SC 29607",
    "phone": "803-779-5121; toll-free 800-681-6805",
    "website": "https://www.able-sc.org/about-us/who-we-are/",
    "cost": "Call to confirm; generally grant-funded",
    "serves": "All ages, all disabilities in 23-county core area; some programs statewide"
  },
  {
    "name": "VA Health Care Enrollment",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "Enroll once for VA primary care, mental health, prescriptions, specialty care. Apply online, phone, mail Form 10-10EZ, or in person. Have DD-214, SSN, insurance, income info ready.",
    "address": "Statewide; mail Health Eligibility Center, PO Box 5207, Janesville, WI 53547-5207",
    "phone": "877-222-8387, Mon-Fri 8am-8pm ET",
    "website": "https://choose.va.gov/health/",
    "cost": "Free to enroll; copays may apply by priority group/income",
    "serves": "Veterans meeting VA service/discharge requirements"
  },
  {
    "name": "Wm. Jennings Bryan Dorn VA Medical Center \u2014 Columbia VA",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "Main VA hospital Columbia/36-county area: primary, mental health, emergency, specialty, pharmacy, homeless-veteran programs. Clinics Anderson, Florence, Greenville, Orangeburg, Rock Hill, Spartanburg, Sumter.",
    "address": "6439 Garners Ferry Road, Columbia, SC 29209-1638",
    "phone": "803-776-4000; 800-293-8262; VA Health Connect 855-679-0214",
    "website": "https://www.va.gov/columbia-south-carolina-health-care",
    "cost": "Free to enroll; copays may apply",
    "serves": "Enrolled veterans, Columbia/Midlands/Upstate/Pee Dee"
  },
  {
    "name": "Ralph H. Johnson VA Medical Center \u2014 VA Charleston",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "Main VA hospital Charleston/coast: inpatient, outpatient, primary, mental health, women's health, specialty. Clinics North Charleston, Goose Creek, Mount Pleasant, Myrtle Beach, Beaufort.",
    "address": "109 Bee Street, Charleston, SC 29401-5799",
    "phone": "843-577-5011; 888-878-6884",
    "website": "https://www.va.gov/charleston-health-care",
    "cost": "Free to enroll; copays may apply",
    "serves": "Enrolled veterans, Charleston/Lowcountry/coastal SC"
  },
  {
    "name": "VA Disability Compensation",
    "category": "Money & Benefits",
    "city": "Statewide",
    "description": "Tax-free monthly payment for illness/injury caused or worsened by service. File Intent to File first, then Form 21-526EZ online/mail/in person or free accredited help (county officer, SCDVA, DAV, Legion, VFW). Never pay to file initial claim.",
    "address": "VA Regional Office Columbia, 6437 Garners Ferry Road Suite 1126, Columbia, SC 29209; mail Claims Intake Center, PO Box 4444, Janesville, WI 53547-4444",
    "phone": "800-827-1000, Mon-Fri 8am-9pm ET",
    "website": "https://www.benefits.va.gov/COMPENSATION/apply.asp",
    "cost": "Free to file",
    "serves": "Veterans with service-connected disabilities"
  },
  {
    "name": "South Carolina Department of Veterans' Affairs (SCDVA)",
    "category": "Support & Mentoring",
    "city": "Statewide",
    "description": "State veterans agency: benefits guidance, county officer connections, claims review/appeals help at VA Regional Office, Dorn VA, North Charleston VA Clinic. Start here if unsure.",
    "address": "1800 St. Julian Place Suite 305, Columbia, SC 29204",
    "phone": "803-734-0200",
    "website": "https://scdva.sc.gov/",
    "cost": "Free",
    "serves": "SC veterans, service members, spouses, survivors, families"
  },
  {
    "name": "County Veterans Affairs Offices \u2014 All 46 SC Counties",
    "category": "Money & Benefits",
    "city": "Statewide",
    "description": "Every SC county has a Veterans Affairs Officer for free help filing disability, pension, survivor, burial, health claims and state benefits. Best first stop; bring DD-214, ID, VA letters if available \u2014 call even without DD-214.",
    "address": "46 county offices statewide via website",
    "phone": "803-734-0200 for help finding county office",
    "website": "https://scdva.sc.gov/county-resources",
    "cost": "Free",
    "serves": "Veterans, spouses, survivors, families in every county"
  },
  {
    "name": "DAV Van Transportation to Dorn VA Medical Center",
    "category": "Transportation",
    "city": "Statewide",
    "description": "Free DAV van rides to scheduled VA appointments for veterans without other transportation, from Greenville, Spartanburg, Anderson, Rock Hill, Florence, Sumter, Orangeburg and other counties. Scheduled appointments only, ambulatory riders, book at least a week ahead safest.",
    "address": "DAV, 6439 Garners Ferry Road, Columbia, SC 29209; pickups vary",
    "phone": "803-776-4000 ext. 57199",
    "website": "https://www.va.gov/columbia-south-carolina-health-care/dav-vans-transportation-for-veterans",
    "cost": "Free",
    "serves": "Veterans with scheduled VA appointments, no other transport"
  },
  {
    "name": "HUD-VASH Housing Vouchers for Veterans",
    "category": "Housing",
    "city": "Statewide",
    "description": "Long-term housing: HUD voucher plus VA case management. VA screens and refers to housing authority \u2014 start with National Call Center for Homeless Veterans or nearest VA homeless program, not housing authority waitlist.",
    "address": "Statewide via VA; Dorn VA Columbia, Johnson VA Charleston",
    "phone": "877-424-3838, 24/7",
    "website": "https://www.va.gov/resources/homeless-help",
    "cost": "Free to apply; rent about 30% adjusted income if housed",
    "serves": "Veterans experiencing homelessness needing case management"
  },
  {
    "name": "SSVF \u2014 Alston Wilkes Society (Veteran Housing Help)",
    "category": "Housing",
    "city": "Statewide",
    "description": "Supportive Services for Veteran Families: case management, housing counseling/search, time-limited rent/utilities/deposit/transport help if eligible. Screening about 1-1.5 weeks; DD-214/VA card if available.",
    "address": "3519 Medical Drive, Columbia, SC 29203; Greenville/Spartanburg offices",
    "phone": "SSVF Intake 803-995-8464; Columbia 803-799-2490",
    "website": "https://www.alstonwilkes.org/veteran-services",
    "cost": "Free",
    "serves": "Low-income veterans homeless/at risk in covered SC counties \u2014 call to confirm county"
  },
  {
    "name": "SSVF \u2014 One80 Place (Lowcountry & Midlands Veterans)",
    "category": "Housing",
    "city": "Statewide",
    "description": "SSVF case management, housing placement, mediation, legal referrals, credit help, time-limited rental/utility/deposit help if eligible.",
    "address": "35 Walnut Street, Charleston, SC 29403; 3710 Landmark Drive Suite 301, Columbia, SC 29204",
    "phone": "Lowcountry 843-212-8668; Midlands 803-726-6348; main 843-723-9477",
    "website": "https://www.one80place.org/get-help",
    "cost": "Free",
    "serves": "Low-income veterans homeless/at risk, Lowcountry/Midlands"
  },
  {
    "name": "SSVF \u2014 ECHO (Eastern Carolina Housing Organization)",
    "category": "Housing",
    "city": "Statewide",
    "description": "SSVF rapid re-housing/prevention, case management, housing placement, short-term financial help if eligible in Pee Dee/Grand Strand counties including Florence, Horry, Sumter, Darlington, Georgetown.",
    "address": "Main office Myrtle Beach; call intake for county office",
    "phone": "843-213-1798 ext. 105; Veteran Outreach 843-492-2594",
    "website": "https://echousing.org/programs/",
    "cost": "Free",
    "serves": "Low-income veteran households homeless/at risk in listed Pee Dee/Grand Strand counties"
  },
  {
    "name": "VA Veterans Pension",
    "category": "Money & Benefits",
    "city": "Statewide",
    "description": "Needs-based monthly payment for wartime veterans limited income who are 65+, permanently/totally disabled, nursing home, or receiving SSDI/SSI. No service-connected rating needed. Higher if housebound/aid and attendance. Apply online, Form 21P-527EZ, regional office, or county officer.",
    "address": "VA Regional Office Columbia, 6437 Garners Ferry Road Suite 1126, Columbia, SC 29209; mail Pension Intake Center, PO Box 5365, Janesville, WI 53547-5365",
    "phone": "800-827-1000",
    "website": "https://choose.va.gov/pensions/",
    "cost": "Free to apply",
    "serves": "Wartime veterans meeting service/discharge/income/net-worth rules; surviving spouses separate"
  },
  {
    "name": "GI Bill Education Benefits",
    "category": "Jobs & Training",
    "city": "Statewide",
    "description": "Education benefits for college, technical/vocational, apprenticeships, on-the-job training, licensing. Post-9/11 up to 36 months, tuition/fees, housing allowance if qualify, books. Verify school VA-approved with Comparison Tool before enrolling.",
    "address": "Statewide online / school certifying official / VA Regional Office Columbia",
    "phone": "888-442-4551, Mon-Fri 8am-7pm ET",
    "website": "https://www.benefits.va.gov/gibill/apply.asp",
    "cost": "Free to apply",
    "serves": "Eligible veterans, service members, Guard/Reserve, some spouses/dependents"
  },
  {
    "name": "Veterans Crisis Line \u2014 Dial 988, Press 1",
    "category": "Health & Recovery",
    "city": "Statewide",
    "description": "Free confidential 24/7 crisis support, any emotional distress not only suicide. Call 988 press 1, text 838255, chat online. No VA enrollment needed. Immediate danger call 911.",
    "address": "Statewide phone/text/chat",
    "phone": "988 press 1; text 838255",
    "website": "https://www.veteranscrisisline.net/",
    "cost": "Free",
    "serves": "All veterans regardless discharge/enrollment, service members, Guard/Reserve, families"
  },
  {
    "name": "SC Works Veteran Employment Services",
    "category": "Jobs & Training",
    "city": "Statewide",
    "description": "Priority employment help at SC Works: LVER/DVOP specialists, career coaching, military-to-civilian resume, job referrals/fairs, training referrals, intensive case management for barriers including disabled veterans. Identify as veteran at center.",
    "address": "SC Works centers statewide; DEW HQ 1550 Gadsden Street, Columbia, SC 29202",
    "phone": "866-831-1724; ask local center for LVER/DVOP",
    "website": "https://scworks.org/jobseeker/jobseeker-programs/veteran-services",
    "cost": "Free",
    "serves": "Veterans, transitioning service members, eligible spouses"
  }
];
async function run(){await mongoose.connect(process.env.MONGO_URI);let a=0,s=0;for(const e of resources){const x=await Resource.findOne({name:e.name,city:e.city});if(x){s++;console.log('Skipped:',e.name);}else{await Resource.create(e);a++;console.log('Added:',e.name);}}console.log(`Done. Added: ${a}, Skipped: ${s}, Total resources now: ${await Resource.countDocuments()}`);await mongoose.disconnect();}
run().catch(async e=>{console.error(e.message);try{await mongoose.disconnect();}catch(_){}process.exit(1);});
