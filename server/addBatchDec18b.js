// addBatchDec18b.js — Transportation + ID/Documents batch, approved Dec 18, 2026
// Run from server/: node addBatchDec18b.js  Safe to re-run, skips existing name+city.
require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('./models/Resource');
const resources = [
  {
    "name": "The COMET (Central Midlands Regional Transit Authority)",
    "category": "Transportation",
    "city": "Columbia",
    "description": "Fixed-route bus service in Columbia and Richland County, with service into parts of Lexington County including West Columbia/Cayce. Runs 7 days a week, generally about 5 a.m.\u201311 p.m. depending on route; no service Thanksgiving or Christmas. DART paratransit: advance-reservation shared rides for qualifying riders with disabilities, $4 one way, reserve 24 hours to 7 days ahead. ReFlex on-demand mini-bus in select areas at regular fare.",
    "address": "COMET Central, 1745 Sumter Street, Columbia, SC 29201",
    "phone": "803-255-7100",
    "website": "http://catchthecometsc.gov/",
    "cost": "$2.00 one way; $1.00 discount (65+, disabilities, veterans, Medicare, youth 16-18 half-fare ID); $4 day / $14 7-day / $40 31-day pass",
    "serves": "General public Columbia/Richland + parts Lexington County; DART qualifying riders with disabilities"
  },
  {
    "name": "CARTA (Charleston Area Regional Transportation Authority)",
    "category": "Transportation",
    "city": "Charleston",
    "description": "Fixed-route buses, weekday Express commuter routes, free downtown DASH shuttles serving Charleston, North Charleston, West Ashley, Mount Pleasant, James Island. Generally Mon-Fri about 5:15 a.m.\u20131 a.m., Sat 6 a.m.\u2013midnight, Sun 7 a.m.\u20139 p.m.; check your route. Tel-A-Ride curb-to-curb paratransit for eligible riders with disabilities within 3/4 mile of fixed routes, $4 one way, apply first, reserve 843-747-0007.",
    "address": "3664 Leeds Ave., North Charleston, SC 29405",
    "phone": "(843) 724-7420",
    "website": "https://ridecarta.com/",
    "cost": "$2.00 fixed route; $3.50 Express; seniors 55+ $1; disabilities $0.75 with ID; low-income $1.25 with CARTA ID; K-12 free with school ID; DASH free",
    "serves": "General public Charleston area; Tel-A-Ride eligible riders with disabilities"
  },
  {
    "name": "SPARTA (Spartanburg Area Regional Transit Agency)",
    "category": "Transportation",
    "city": "Spartanburg",
    "description": "City buses to all areas of Spartanburg and several destinations outside city limits; routes connect at SPARTA Passenger Center. Mon-Fri 6 a.m.\u20136 p.m., Sat 10 a.m.\u20136 p.m., no Sunday/major holidays. ADA paratransit curb-to-curb for certified riders within 3/4 mile of routes; SpartaGo on-demand shared rides in select zones $2 by card.",
    "address": "SPARTA Passenger Center, 100 N Liberty Street, Spartanburg, SC 29306",
    "phone": "864-562-4287",
    "website": "https://www.cityofspartanburg.org/296/Public-Transportation",
    "cost": "$1.25 adult; $0.75 student/elderly/disabled with ID ($0.50 off-peak); $2.50 day pass; $37.50 31-day",
    "serves": "General public Spartanburg; ADA paratransit certified riders"
  },
  {
    "name": "PDRTA \u2014 Florence Transit (Pee Dee Regional Transportation Authority)",
    "category": "Transportation",
    "city": "Florence",
    "description": "Public buses in Florence and six-county Pee Dee region. Florence Routes 1-4 Mon-Fri 6 a.m.\u20139 p.m., Sat 8 a.m.\u20134 p.m. Fare-free in Florence County since Aug 11, 2025. ADA paratransit fare-free curb-to-curb for pre-qualified riders within 3/4 mile of fixed route; reserve (843) 665-2227 option 2, confirm hours when booking.",
    "address": "313 S Stadium Rd, Florence, SC 29506",
    "phone": "(843) 665-2227",
    "website": "https://pdrta.org/",
    "cost": "Free in Florence County",
    "serves": "General public Florence/Pee Dee; ADA paratransit eligible riders"
  },
  {
    "name": "Coast RTA (Waccamaw Regional Transportation Authority)",
    "category": "Transportation",
    "city": "Myrtle Beach",
    "description": "Fixed-route buses in Myrtle Beach/Horry and Georgetown counties to Conway, North Myrtle Beach, airport/Market Common, Surfside, Murrells Inlet, Pawleys Island, Georgetown. Seven days a week except New Year's, Thanksgiving, Christmas; hours vary by route. Transfer at Ivory Wilson Transfer Center, 10th Ave North. ADA paratransit curb-to-curb within 3/4 mile of fixed route, pre-qualified, $2 each way.",
    "address": "1418 Third Avenue, Conway, SC 29526 (main office)",
    "phone": "843-488-0865",
    "website": "https://coastrta.com/",
    "cost": "$1.00 per boarding; contactless capped $3.50/day; reduced-fare free non-peak",
    "serves": "General public Myrtle Beach/Horry + parts Georgetown; ADA paratransit eligible"
  },
  {
    "name": "York County Access",
    "category": "Transportation",
    "city": "Rock Hill",
    "description": "Demand-response public transportation for Rock Hill/York County (My Ride fixed route ended May 22, 2026). Essential Service countywide for medical, pharmacy, grocery, dialysis Mon-Fri 6 a.m.\u20136 p.m., schedule 48+ hours ahead. Ride-to-Work within Rock Hill city limits Mon-Fri 5:30-9 a.m. and 3:30-6 p.m., schedule 24+ hours ahead. Call to confirm Saturday availability.",
    "address": "917 Standard Street, Rock Hill, SC 29730",
    "phone": "803-327-6694 ext. 2",
    "website": "https://www.yorkcountysc.gov/697/Transportation",
    "cost": "$2.50 each way",
    "serves": "Rock Hill/York County residents, essential and work trips"
  },
  {
    "name": "Electric City Transit",
    "category": "Transportation",
    "city": "Anderson",
    "description": "City of Anderson fixed-route buses Mon-Fri 6:30 a.m.\u20136:30 p.m., no listed holidays. Buses may deviate up to 3/4 mile for senior/disabled riders off-route; call at least 1 hour ahead, say if wheelchair lift needed.",
    "address": "1100 Southwood Street, Anderson, SC 29624",
    "phone": "864-231-7625",
    "website": "https://www.cityofandersonsc.com/transit/",
    "cost": "Adults $0.50; students/seniors 65+/disabled/Medicare $0.25; children and veterans with ID free; exact change",
    "serves": "General public Anderson; off-route pickup seniors/disabilities"
  },
  {
    "name": "Santee Wateree Regional Transportation Authority (SWRTA)",
    "category": "Transportation",
    "city": "Sumter",
    "description": "Fixed routes in City of Sumter, Cherryvale, Shaw AFB, commuter Sumter to Columbia. Normal hours 5:30 a.m.\u20137 p.m., route times vary. ADA paratransit Mon-Fri 6 a.m.\u20136 p.m. within 3/4 mile of fixed route, reserve 48+ hours, pre-approval required. Demand-response urban/rural Sumter County space-available.",
    "address": "129 S. Harvin Street, Sumter, SC 29150",
    "phone": "803-775-9347",
    "website": "https://www.swrta.com/",
    "cost": "Fixed $1.00; half fare $0.50 (65+, Medicare, veterans ID); ADA $2 each way; zone $3-$7",
    "serves": "General public Sumter County; ADA eligible; Columbia commuters"
  },
  {
    "name": "Best Friend Express (Aiken County Transit System)",
    "category": "Transportation",
    "city": "Aiken",
    "description": "Flag-stop fixed routes through Aiken and North Augusta about every 2 hours \u2014 wave bus down along route \u2014 transfers to Augusta Transit. Stops include courthouse, hospital, Aiken Tech, USC Aiken. Wheelchair-accessible, bike racks. Check current schedule before riding (official hours listings conflict). Dial-A-Ride ADA demand-response within 3/4 mile of routes Mon-Fri $3 each way, application, schedule 1+ day ahead: (803) 648-5447 ext. 2340.",
    "address": "Lower Savannah COG, 2748 Wagener Road, Aiken, SC 29802",
    "phone": "(803) 649-7981",
    "website": "https://www.bestfriendexpress.com/",
    "cost": "$2 adults; $1.50 students ID; $1 seniors 60+/disabilities/Medicare; Dial-A-Ride $3",
    "serves": "General public Aiken/North Augusta; Dial-A-Ride eligible disabilities"
  },
  {
    "name": "MAT Trans \u2014 Greenwood County Public Transportation",
    "category": "Transportation",
    "city": "Greenwood",
    "description": "No fixed-route bus in Greenwood. Demand-response door-to-door rides within 4-mile radius of Greenwood County Courthouse for medical, grocery, pharmacy, bank, work, school. Wheelchair-accessible. Reserve before 2 p.m. day before (earlier if possible). Mon-Fri 7:30 a.m.\u20135:30 p.m., closed major holidays.",
    "address": "MAT Trans, 1421 South Main Street, McCormick, SC 29835 (agency; service area Greenwood)",
    "phone": "(864) 538-4500 reservations; (864) 465-2626 agency",
    "website": "https://www.mcsc-mat.org/mat-transit",
    "cost": "$1 per trip / $2 round trip in Greenwood service area",
    "serves": "Anyone all ages within 4-mile courthouse area (under 18 with adult)"
  },
  {
    "name": "HART \u2014 Hartsville Free Transit (PDRTA)",
    "category": "Transportation",
    "city": "Hartsville",
    "description": "Free fixed-route bus loop in Hartsville (Walmart, Carolina Pines hospital, high school, housing). Sept 2025 brochure: Mon-Fri 8 a.m.\u20131 p.m. and 2-7 p.m., Sat 10 a.m.\u20132 p.m. \u2014 call to confirm current hours. ADA-accessible; PDRTA door-to-door ADA paratransit \u2014 call dispatch for Hartsville eligibility/hours.",
    "address": "PDRTA, 313 S Stadium Rd, Florence, SC 29506 (HQ; board at Hartsville stops)",
    "phone": "(843) 665-2227 ext. 2",
    "website": "https://pdrta.org/our-services",
    "cost": "Free",
    "serves": "General public Hartsville/Darlington County"
  },
  {
    "name": "South Carolina State Identification Card (SCDMV)",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "Get a SC photo ID if you live in SC, are at least 5, and do not have a valid SC driver's license or beginner's permit. An ID card does not give driving privileges. Apply in person at an SCDMV branch with Form 447-NC and your Social Security number; legal name and date of birth must match SSA records. Bring originals or government-issued copies (not photocopies/scans) proving identity, U.S. citizenship, and date of birth \u2014 such as a government-issued birth certificate or unexpired U.S. passport \u2014 proof of current physical SC address dated within 9 months (one proof for standard ID, two for REAL ID), and documents for every legal name change. You get a temporary certificate at the branch (valid up to 30 days where accepted); the card arrives by mail in 7\u201315 business days and lasts 8 years. Veterans can ask about a veteran designation (bring DD Form 214). Eligible citizens may renew online if within 12 months of expiration and other conditions are met; expired 9+ months means renew in person.",
    "address": "SCDMV branches statewide \u2014 check the branch locator. Branches commonly list Mon/Tue/Thu/Fri 8:30am\u20135pm, Wed 9:30am\u20135pm, closed weekends; confirm your branch and holidays.",
    "phone": "(803) 896-5000",
    "website": "https://dmv.sc.gov/Driver-Services/Identification-Cards",
    "cost": "Free for ages 17+ (original and renewal, standard or REAL ID); $15 ages 5\u201316; replacement $10 (free if 17+ and within 1 year of expiration). Card payments may carry a service fee.",
    "serves": "SC residents age 5+ without a valid SC license/beginner's permit, including adults coming home who need photo ID."
  },
  {
    "name": "South Carolina Birth Certificate \u2014 Vital Records",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "Order a certified copy of a birth certificate for a birth in SC since 1915. You may request your own if you are 18+; a parent named on the certificate, legal guardian, or legal representative may also request it. Cheapest is mail: application + copy of valid government/school/employer photo ID + $12 non-refundable search fee (includes one certified copy if found; extra copies $3 each in same order); mail processing averages about 4 weeks. In person at the state or a regional Vital Records office: $17 including one copy, +$3 per extra; bring application and valid photo ID; same-day is the goal but not guaranteed. Online (only for the person named, only via DPH-approved Go Certificates or VitalChek): $17 + $3/extra + about $8.70 processing before shipping, 5\u20137 business days average. VitalChek phone orders 1-877-284-1008 add a $12.85 service charge. All Vital Records offices can issue certificates from any SC county. Columbia drop-off: $12 (~4 weeks) or $17 (5 business days or less).",
    "address": "State office 2600 Bull St, Columbia, SC 29201 (8:30am\u20135pm). Regional offices incl. Beaufort, North Charleston, Orangeburg, Aiken, Rock Hill, Florence, Conway, Sumter, Anderson, Greenville, Greenwood, Spartanburg. Mail: SC Dept. of Public Health, Vital Records, P.O. Box 2046, West Columbia, SC 29171.",
    "phone": "(803) 898-3630",
    "website": "https://dph.sc.gov/public/vital-records/birth-certificates",
    "cost": "$12 by mail/drop-off standard; $17 in person/expedited; $3 per additional copy same order; online about $25.70\u2013$25.75 for one copy before shipping. Search fees non-refundable.",
    "serves": "Adults born in SC who need a certified birth certificate for ID, work, or benefits; parents named on certificate, guardians, legal representatives."
  },
  {
    "name": "Replacement Social Security Card",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "Replace a lost or stolen Social Security card for free. You may not need a physical card if you know your number. Start online; eligible U.S. citizens 18+ can request a replacement online, generally with a my Social Security account, U.S. mailing address, driver's license or state ID, and no name/record change. If you cannot finish online, SSA guides you to schedule a local office/Card Center appointment, or use Form SS-5. In person bring one current unexpired identity document in your legal name (preferably license, state ID, or passport); originals or agency-certified copies only \u2014 photocopies/notarized copies not accepted, and a birth certificate alone is not proof of identity. Born outside the U.S.: also bring proof of citizenship or lawful work-authorized status if SSA does not have it. Offices cannot print cards; card arrives by mail in 5\u201310 business days.",
    "address": "Local Social Security office for your ZIP \u2014 use SSA office locator; call/schedule before visiting.",
    "phone": "1-800-772-1213 (Mon\u2013Fri 8am\u20137pm most time zones); TTY 1-800-325-0778",
    "website": "https://www.ssa.gov/number-card/replace-card",
    "cost": "Free online and in person. Never pay a website or caller for a replacement card.",
    "serves": "People who already have a Social Security number and need a replacement card."
  },
  {
    "name": "SC Voter Registration \u2014 Restoring Your Vote After a Felony Conviction",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "In SC, a person convicted of a felony or election-law offense cannot register or vote until the entire sentence is completed \u2014 including prison/jail, probation, and parole \u2014 or until pardoned. Release alone is not enough if probation/parole is still active. Once the full sentence is complete, submit a NEW voter-registration application to your county voter registration office; it does not restart automatically. You must be a U.S. citizen, 18 by the next election, and live in the county/precinct where you register. Register online with an SC license/DMV ID, or by mail, email, fax, or in person at the county elections office (also at DMV, DSS, Vocational Rehabilitation and other NVRA agencies). Mail/in-person: copy of current valid photo ID OR utility bill, bank statement, paycheck, or government document with name and county address. To vote in person bring SC license, SC DMV ID, SC photo voter card, federal military ID, or U.S. passport. No photo ID? The county office provides a FREE photo voter registration card \u2014 register and get your photo taken the same day. Register at least 30 days before an election.",
    "address": "SC State Election Commission, 1122 Lady St, Suite 500, Columbia, SC 29201; register through your county voter registration and elections office.",
    "phone": "(803) 734-9060",
    "website": "https://scvotes.gov/voters/register-to-vote/",
    "cost": "Free, including free photo voter registration card.",
    "serves": "Eligible SC residents, including people who completed a felony sentence or received a pardon."
  },
  {
    "name": "SC Thrive",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "Free help applying for SNAP, Healthy Connections Medicaid, Medicare Savings Programs, Welvista prescription assistance, TANF and other benefits, plus free tax filing through Thrive Hub (AGI $89k or less). Counselors screen for eligibility and help with applications in English or Spanish. Create a Thrive Hub account to search resources, save documents, and track applications; benefit applications through Thrive Hub require connecting with a partner organization/counselor. Ask the contact center whether they or a local partner can help replace ID/birth certificate/Social Security documents.",
    "address": "120 Research Dr, Columbia, SC 29203 (office address per SC DSS listing \u2014 call first, not a confirmed walk-in site)",
    "phone": "800-726-8774",
    "website": "https://scthrive.org/need-help/",
    "cost": "Free",
    "serves": "All 46 SC counties; individuals and families, including veterans and seniors."
  },
  {
    "name": "South Carolina Public Libraries / SC State Library Card",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "Library cards are typically free for county residents. Most libraries ask for photo ID plus proof of current address if the ID does not show it (utility bill, lease, bank statement, recent mail). Some systems accept a letter from a shelter, agency, or employer, and some offer limited courtesy cards for people in temporary housing \u2014 ask your local branch what they accept. You do not need a card to visit or use seating/Wi-Fi in most branches; a card unlocks borrowing, public computers/printers/scanners, eBooks, online classes and job-search resources. SC residents 18+ can also get a free SC State Library card \u2014 physical card mailed in 7\u201310 days, or an e-card with instant digital access \u2014 useful while waiting on other documents. Find your local library through the State Library directory.",
    "address": "SC State Library, 1500 Senate St, Columbia, SC 29201; local branches statewide.",
    "phone": "(803) 734-8026",
    "website": "https://www.statelibrary.sc.gov/node/3918",
    "cost": "Free for county residents / SC residents 18+ (State Library); non-resident county cards may cost ~$25\u2013$50/yr; small printing/replacement fees vary.",
    "serves": "Everyone; no card needed just to enter and use the space."
  },
  {
    "name": "U.S. Passport (U.S. Department of State)",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "A passport is federal photo ID and proof of citizenship. Passport book works for all international travel including flights. Passport card is wallet-sized and cheaper but only for land/sea travel to Canada, Mexico, Bermuda and the Caribbean \u2014 not international flights. First-time adults apply in person with Form DS-11 (fill out, do not sign until the acceptance agent tells you) at an acceptance facility \u2014 usually a post office, library, or local government office; check if an appointment is needed. Bring proof of U.S. citizenship (certified birth certificate, prior passport, or naturalization certificate \u2014 original/certified copy plus photocopy), government photo ID plus photocopy, and one 2x2 color photo from the last 6 months. Documents are mailed back separately, up to 4 weeks after the passport. Routine processing 4\u20136 weeks, expedited 2\u20133 weeks, not including mailing.",
    "address": "No single address \u2014 find an acceptance facility at travel.state.gov.",
    "phone": "877-487-2778 (National Passport Information Center)",
    "website": "https://travel.state.gov/",
    "cost": "Adult first-time: book $130 + $35 execution = $165; card $30 + $35 = $65; both $195. Expedited +$60. Two separate payments (check/money order to U.S. Department of State; $35 to facility). Beware look-alike sites charging extra \u2014 only travel.state.gov is official.",
    "serves": "U.S. citizens; adult book/card valid 10 years."
  },
  {
    "name": "SC Legal Name Change (Family Court)",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "Adults change their name by petitioning Family Court in their county of residence (SC Code 15-49-10 to -50), generally after at least 6 months of SC residency (court may waive for victims of domestic violence, stalking, trafficking or abuse who fear for their safety). Attach SLED fingerprint-based criminal background check results, SLED sex-offender-registry screening statement, DSS Central Registry screening statement, and sworn affidavits (including child support/alimony owed and residency). No newspaper publication is required. A judge may hold a hearing \u2014 practice varies by county, so ask the Clerk of Court for the local packet. Marriage/divorce name changes are simpler separate paths. After the order, update Social Security, SCDMV, and other records with a certified copy.",
    "address": "Family Court / Clerk of Court in your county of residence.",
    "phone": "Varies by county Clerk of Court.",
    "website": "https://www.sccourts.org/media/jbglk0xs/faq_eng_family-court.pdf",
    "cost": "$150 filing fee, plus about $25 SLED check, about $8 DSS screening, fingerprinting/notary/postage/certified copies \u2014 plan roughly $185\u2013$200+. Cannot afford it? Ask about Motion and Affidavit to Proceed In Forma Pauperis (form SCCA 405 FC, notarized) to request a fee waiver.",
    "serves": "SC residents 18+ (minors via parent/guardian; attorney advised)."
  },
  {
    "name": "SCDC Reentry Services \u2014 Documents Before Release",
    "category": "ID & Documents",
    "city": "Statewide",
    "description": "SCDC says reentry preparation begins 24 months before release, and necessary credentials \u2014 birth certificates, Social Security cards, and DMV IDs \u2014 are obtained before release, with benefits arranged through SC Thrive. If you or a loved one is still incarcerated, ask the case manager/transition coordinator to confirm each document is in hand before the release date. This is an in-custody program, not a walk-in service after release; people already out should use SCDMV, SC Thrive, Rainy Day Fund (via a provider), or call 211.",
    "address": "SCDC institutions statewide.",
    "phone": "Not listed for public document requests.",
    "website": "https://www.doc.sc.gov/programs",
    "cost": "No public fee listed.",
    "serves": "People in SCDC custody approaching release, and their families."
  },
  {
    "name": "United Ministries Place of Hope Day Shelter",
    "category": "ID & Documents",
    "city": "Greenville",
    "description": "Day shelter offering showers, laundry, lockers, telephone access, case management, and assistance with identification documents for people experiencing homelessness. Walk-in services Mon/Tue/Thu/Fri 8:00\u201311:00am (contact page lists Mon\u2013Fri 8\u201311am \u2014 confirm before going). Not an overnight shelter; for shelter tonight they direct people to 2-1-1.",
    "address": "600 Pendleton St, Greenville, SC 29601 (main office 606 Pendleton St)",
    "phone": "864-232-6463",
    "website": "https://united-ministries.org/get-help",
    "cost": "Free",
    "serves": "People experiencing homelessness/scarcity in the Greenville area."
  },
  {
    "name": "Charleston Legal Access",
    "category": "Legal Help",
    "city": "Charleston",
    "description": "Nonprofit sliding-scale law firm for people who earn too much for free legal aid but cannot afford standard attorney rates. Published rates start at $60/hour based on income and family size. Typically serves Charleston, Berkeley, and Dorchester counties \u2014 not statewide.",
    "address": "Charleston area \u2014 see website for current address/intake.",
    "phone": "843-640-5980 ext. 4",
    "website": "https://www.charlestonlegalaccess.org/about",
    "cost": "Sliding scale from $60/hour.",
    "serves": "Low-to-moderate income residents of Charleston/Berkeley/Dorchester counties."
  },
  {
    "name": "South Carolina Expungement \u2014 Clearing Eligible Arrest or Conviction Records",
    "category": "Legal Help",
    "city": "Statewide",
    "description": "An expungement is a court order (Order for Destruction of Arrest Records) removing eligible charges or convictions from your record. SLED does not start the process and cannot remove a charge without a court order. For most cases apply through the Solicitor's office in the judicial circuit where the charge originated; for a non-conviction in Magistrate/Municipal Court, contact that court directly. Eligible cases can include dismissed/dropped/not-guilty charges; successful Pretrial Intervention, Alcohol or Traffic Education; certain first-offense fraudulent-check, conditional-discharge drug, youthful-offender, juvenile, and failure-to-stop cases; and some low-level convictions after the waiting period (e.g. a conviction carrying no more than 30 days or a $1,000 fine may be eligible after 3 years with no other convictions; third-degree domestic violence generally 5 years). Major offenses, most traffic offenses, and DUI convictions cannot be expunged. Ask the Solicitor to confirm eligibility before paying \u2014 fees are not refunded if ineligible.",
    "address": "Solicitor's office for the circuit where the charge originated, or Magistrate/Municipal Court for eligible non-convictions there. SLED HQ 4400 Broad River Rd, Columbia, SC 29210; SLED Expungement Dept, P.O. Box 21398, Columbia, SC 29221.",
    "phone": "SLED main 803-737-9000 (application goes to Solicitor/court of origin)",
    "website": "https://sled.sc.gov/departments/criminal-justice-information-services-cjis",
    "cost": "Usually $310 per order: $250 to Solicitor's office + $25 to SLED + $35 to Clerk of Court, paid as directed. Nonrefundable if ineligible. Many non-convictions (dismissed/not prosecuted without plea arrangement) have NO expungement fees. SLED record check afterward to confirm removal: $25.",
    "serves": "People with eligible SC arrest, charge, or conviction records."
  },
  {
    "name": "South Carolina Pardon",
    "category": "Legal Help",
    "city": "Statewide",
    "description": "A pardon forgives a conviction's legal consequences and restores civil rights \u2014 register/vote, jury service, hold public office, occupational licensing. A pardon does NOT erase the conviction from your record; you must still acknowledge it when required. Decided by the seven-member SC Board of Paroles and Pardons, not the Governor. Probationers may apply after discharge; people discharged from a sentence may apply after discharge; parolees after 5 years successful supervision (or discharge/completion of maximum parole period if less). All restitution and collection fees must be paid in full, including on another conviction. Application includes letters of reference; Board investigates and holds a hearing; pardon requires two-thirds Board vote and is never guaranteed. Timeline about 7\u20139 months to hearing.",
    "address": "SC Dept. of Probation, Parole and Pardon Services, 293 Greystone Blvd, Columbia, SC 29210; mailing P.O. Box 207, Columbia, SC 29202.",
    "phone": "Parole/Pardon info 803-734-3505; general 803-734-9220",
    "website": "https://dppps.sc.gov/form/contact",
    "cost": "$100 application fee. If denied, wait 1 year before reapplying and paying again.",
    "serves": "People with SC convictions meeting discharge/supervision and restitution requirements."
  },
  {
    "name": "South Carolina Legal Services",
    "category": "Legal Help",
    "city": "Statewide",
    "description": "Statewide nonprofit law firm providing free civil legal help to eligible low-income South Carolinians: housing/eviction, foreclosure, public benefits, family/domestic violence, consumer, health coverage, veterans' issues, and other non-criminal problems. Does NOT handle criminal cases. Apply through statewide intake (LATIS) or online via LawHelp.org/SC. Eligibility depends on income, assets, and issue type \u2014 generally household income at or below 125% of Federal Poverty Level, some grant exceptions. Intake does not guarantee representation; no legal advice during initial intake call.",
    "address": "Columbia 2109 Bull St, Columbia, SC 29201. Also North Charleston, Conway, Florence, Greenville, Orangeburg, Rock Hill, Spartanburg offices.",
    "phone": "Statewide intake 1-888-346-5592; Columbia area 803-744-9430. Mon\u2013Thu 9am\u20136pm.",
    "website": "https://sclegal.org/services/",
    "cost": "Free attorney services for eligible accepted cases; clients may owe some case-related costs.",
    "serves": "Low-income SC residents statewide with eligible civil legal problems."
  },
  {
    "name": "SC Bar Lawyer Referral Service",
    "category": "Legal Help",
    "city": "Statewide",
    "description": "Connects people with a lawyer by type of law and location. Call during referral hours or use online referral 24/7. Participating lawyers agree to charge no more than $50 for a 30-minute consultation; beyond 30 minutes or if you hire them, normal fees apply. Lower-cost way to ask whether expungement, pardon, housing, family, or employment matter is worth pursuing. Lawyers do not take pro bono cases through this program, and the SC Bar itself does not take clients. For free help try SC Legal Services or SC Free Legal Answers first.",
    "address": "South Carolina Bar, 950 Taylor St, Columbia, SC 29201.",
    "phone": "(803) 799-7100, Mon\u2013Fri 9am\u2013noon and 1\u20135pm",
    "website": "https://www.scbar.org/for-the-public/quicklinks/get-legal-help",
    "cost": "Up to $50 for first 30-minute consultation; normal fees after.",
    "serves": "Anyone in SC who needs a lawyer and can pay at least the consultation fee."
  },
  {
    "name": "SC Free Legal Answers and LawHelp.org/SC",
    "category": "Legal Help",
    "city": "Statewide",
    "description": "Free online clinic where qualifying users post a civil legal question and get brief advice from a volunteer SC lawyer \u2014 guidance only, not full representation or court filing. Qualify if household income is less than 250% of federal poverty level, liquid assets $5,000 or less, no attorney already hired for the matter, max 3 questions per year. No criminal-law matters; cannot be used by people currently incarcerated. LawHelp.org/SC provides free legal information on housing, family, benefits, consumer issues, expungements/pardons, and links to SC Legal Services online intake.",
    "address": "Online only.",
    "phone": "No intake phone for Free Legal Answers; for representation call SC Legal Services 1-888-346-5592.",
    "website": "https://sc.freelegalanswers.org/AttorneyFAQ",
    "cost": "Free for eligible users.",
    "serves": "Low-income SC residents with civil legal questions, not incarcerated, without a lawyer for the issue."
  }
];
async function run(){
  await mongoose.connect(process.env.MONGO_URI);
  let added=0, skipped=0;
  for(const entry of resources){
    const existing=await Resource.findOne({name:entry.name,city:entry.city});
    if(existing){skipped++;console.log('Skipped:',entry.name,'-',entry.city);}
    else{await Resource.create(entry);added++;console.log('Added:',entry.name,'-',entry.city);}
  }
  const total=await Resource.countDocuments();
  console.log(`Done. Added: ${added}, Skipped: ${skipped}, Total resources now: ${total}`);
  await mongoose.disconnect();
}
run().catch(async(err)=>{console.error('failed:',err.message);try{await mongoose.disconnect();}catch(e){}process.exit(1);});
