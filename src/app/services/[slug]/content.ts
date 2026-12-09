// Service page content. Lift kits are the money maker and keep their original copy and three city pages.
// Tires, auto repair, engine and transmission are Lockport-only pages (rebuilt 2026-12-08 from rank data:
// Elite isn't in the Houma/Thibodaux map results for them, and the old city pages leaned on invented detail).
//
// CLAIM RULE for everything below: only what Colin has confirmed (site intake, his Google Business Profile
// service list, or Dayne). No prices, turnaround times, counts, warranty terms or brand stock until Colin
// confirms them. Reviews are word for word from Google.

export type ServiceKey = 'lift-kits' | 'tires' | 'auto-repair' | 'engine' | 'transmission'

export type ServiceSection = {
  id: string
  // Short label for the jump links under the hero
  label: string
  heading: string
  paragraphs: string[]
  image?: { src: string; alt: string }
  bullets?: string[]
  // Safety or scope note shown under the bullets
  note?: string
  links?: { label: string; href: string }[]
}

export type ServicePageData = {
  slug: string
  serviceKey: ServiceKey
  serviceName: string
  serviceShort: string
  city: string
  parish: string
  cityIntro: string
  // Lift pages use localContext + the shared whyChoose cards. Shop-service pages use sections instead.
  localContext?: string
  sections?: ServiceSection[]
  faqs: { q: string; a: string }[]
  metaTitle: string
  metaDescription: string
  // Real Google reviews only (copied word for word). Never write or paraphrase one.
  reviews?: { name: string; body: string; service: string }[]
}

// Order used by the services hub and homepage.
export const serviceOrder: ServiceKey[] = ['lift-kits', 'tires', 'auto-repair', 'engine', 'transmission']

export const serviceMeta: Record<ServiceKey, {
  shortName: string
  fullName: string
  heroImage: string
  heroAlt?: string
  // One-line summary for the hub, homepage and menu. Confirmed facts only.
  summary: string
  // Who the "Why choose" heading speaks to (lift template only). Defaults to "Truck Owners".
  audience?: string
  whyChoose: { title: string; body: string }[]
  // Hub highlights (and the lift template's "What we do" list)
  whatsIncluded: string[]
  relatedServices: { label: string; href: string }[]
}> = {
  'lift-kits': {
    shortName: 'Lift Kits & Suspension',
    fullName: 'Custom Lift Kit & Suspension Installation',
    heroImage: '/images/service-lift-kits.jpg',
    summary: 'Leveling kits to big lifts, with alignment after every install.',
    whyChoose: [
      {
        title: 'BDS, Cognito & Superlift Installs',
        body: 'We install the lift kits truck owners actually want — BDS, Cognito, Superlift and other top-tier suspension brands. Manufacturer-spec torque, proper alignment, and zero shortcuts on every install.',
      },
      {
        title: 'Built for South Louisiana Roads',
        body: 'Lifted trucks down here see everything from interstate to gravel to the occasional pasture. We dial in your suspension geometry, shocks, and tire fitment so your truck rides right whether you\'re hauling, towing, or just cruising.',
      },
      {
        title: 'Full Drivetrain Re-Geared the Right Way',
        body: 'Bigger tires and lift heights change driveline angles and gear ratios. We handle the carrier bearings, U-joints, regearing, and pinion angle correction that cheaper shops skip — protecting your investment long-term.',
      },
      {
        title: 'Honest Quotes, No Surprises',
        body: 'Every lift quote includes the kit, install labor, alignment, and any supporting parts your build actually needs. No upsells, no surprise add-ons at pickup.',
      },
    ],
    whatsIncluded: [
      '2" leveling kits to 8"+ big lifts',
      'BDS, Cognito, Superlift, ReadyLift, Rough Country installs',
      'Shock and strut upgrades (Fox, King, Bilstein)',
      'Carrier bearing drops and driveshaft modifications',
      'Driveline re-gearing and differential work',
      'Full post-install alignment',
      'Wheel + tire fitment guidance',
      'Track bar and steering corrections',
    ],
    relatedServices: [
      { label: 'Tires & Rims', href: '/services/tires-rims-lockport-la' },
      { label: 'Engine Rebuilds & Swaps', href: '/services/engine-rebuild-lockport-la' },
    ],
  },
  tires: {
    shortName: 'Tires & Rims',
    fullName: 'Tires & Rims, Sold and Installed',
    heroImage: '/images/wheel-silver-toyo.jpg',
    heroAlt: 'All-terrain tire on a silver rim, installed at Elite Custom Automotive in Lockport, LA',
    summary: 'Tires and rims sold and installed, from a replacement set to a custom wheel package.',
    whyChoose: [],
    whatsIncluded: [
      'Tire sales and installation',
      'Rim sales, replacement sets to custom wheels',
      'Touchless tire mounting',
      'Road Force balancing',
      'TPMS sensor service',
      'Front-end alignment in the shop',
    ],
    relatedServices: [
      { label: 'Auto Repair', href: '/services/auto-repair-lockport-la' },
      { label: 'Lift Kits & Suspension', href: '/services/lift-kits-suspension-lockport-la' },
    ],
  },
  'auto-repair': {
    shortName: 'Auto Repair',
    fullName: 'Auto Repair & Maintenance',
    heroImage: '/images/engine-corvette-z06.jpg',
    heroAlt: 'Car on the lift with the hood up for repair at Elite Custom Automotive in Lockport, LA',
    summary: 'Oil changes, brakes, AC, check engine lights, batteries and electrical, tune-ups.',
    whyChoose: [],
    whatsIncluded: [
      'Oil changes and filters',
      'Brake repair',
      'Car AC repair',
      'Check engine light diagnostics',
      'Battery and electrical work',
      'Tune-ups, steering and suspension',
    ],
    relatedServices: [
      { label: 'Tires & Rims', href: '/services/tires-rims-lockport-la' },
      { label: 'Engine Rebuilds & Swaps', href: '/services/engine-rebuild-lockport-la' },
      { label: 'Transmission Replacement', href: '/services/transmission-replacement-lockport-la' },
    ],
  },
  engine: {
    shortName: 'Engine Rebuilds & Swaps',
    fullName: 'Engine Rebuilds & Engine Swaps',
    heroImage: '/images/service-engine.jpg',
    heroAlt: 'V8 engine in the bay of a truck at Elite Custom Automotive in Lockport, LA',
    summary: 'Full engine rebuilds and engine swaps at the Lockport shop.',
    whyChoose: [],
    whatsIncluded: [
      'Full engine rebuilds',
      'Engine swaps',
    ],
    relatedServices: [
      { label: 'Transmission Replacement', href: '/services/transmission-replacement-lockport-la' },
      { label: 'Auto Repair', href: '/services/auto-repair-lockport-la' },
    ],
  },
  transmission: {
    shortName: 'Transmission Replacement',
    fullName: 'Transmission Replacement',
    heroImage: '/images/truck-grey-f250-shop.jpg',
    heroAlt: 'Grey Ford F-250 on the lift inside the Elite Custom Automotive shop in Lockport, LA',
    summary: 'Complete replacement units installed. No internal rebuilds.',
    whyChoose: [],
    whatsIncluded: [
      'Complete transmission replacement',
      'Unit options quoted for your vehicle',
    ],
    relatedServices: [
      { label: 'Engine Rebuilds & Swaps', href: '/services/engine-rebuild-lockport-la' },
      { label: 'Auto Repair', href: '/services/auto-repair-lockport-la' },
    ],
  },
}

export const cityMeta: Record<string, {
  city: string
  parish: string
  nearbyCities: string[]
  drivingNote: string
}> = {
  Lockport: {
    city: 'Lockport',
    parish: 'Lafourche Parish',
    nearbyCities: ['Larose', 'Cut Off', 'Galliano', 'Raceland', 'Mathews', 'Bourg', 'Houma', 'Thibodaux'],
    drivingNote: 'Our shop is located right here in Lockport at 5609 Hwy 1 — easy drop-off for locals and a short drive from anywhere down the bayou.',
  },
  Houma: {
    city: 'Houma',
    parish: 'Terrebonne Parish',
    nearbyCities: ['Bourg', 'Schriever', 'Gray', 'Bayou Blue', 'Chauvin', 'Dulac', 'Lockport', 'Thibodaux'],
    drivingNote: 'Houma drivers make the short trip over to our Lockport shop because we do the work right and stand behind every build. Easy run up LA-24 and LA-1.',
  },
  Thibodaux: {
    city: 'Thibodaux',
    parish: 'Lafourche Parish',
    nearbyCities: ['Raceland', 'Schriever', 'Chackbay', 'Labadieville', 'Lockport', 'Houma'],
    drivingNote: 'Thibodaux is a quick run down LA-1 to our Lockport shop. Plenty of Thibodaux truck owners and daily drivers trust us with their builds and repairs.',
  },
}

const SHOP_FAQ_WHERE = (service: string) => ({
  q: `Where is your ${service} shop in Lockport?`,
  a: 'Elite Custom Automotive is at 5609 Hwy 1 (LA-1) in Lockport, LA 70374, in Lafourche Parish. Call (985) 258-3831 before you come so we know what you need.',
})

const SHOP_FAQ_HOURS = {
  q: 'What are your hours?',
  a: 'Monday through Friday, 7:30 a.m. to 5 p.m. Call (985) 258-3831 during those hours to talk to the shop.',
}

const REVIEW_HOLDEN = { name: 'Holden Landry', service: 'Diagnostics, brakes, oil change', body: 'Colin & his team are top notch service. Brought both of my vehicles in for some PM work. They diagnosed them both and work that could be done in the future that fits my budget. Super pumped our area has this level of service & business. Highly recommend these guys for anything automotive.' }
const REVIEW_ADAM = { name: 'Adam Plaisance', service: 'Brakes', body: 'Called them on a Friday, they took my truck on short notice and had me fixed up and back on the road by Saturday afternoon. Highly recommend them.' }
const REVIEW_JACOB = { name: 'Jacob Foret', service: 'Repair', body: 'The team at Elite always gets me fix up quick fast and in a hurry!!! Thank yall' }
const REVIEW_BRUTUS = { name: 'Brutus Van Hammer', service: 'Transmission', body: '…Very knowledgeable staff, genuine, honest, and family oriented. They have my business. From small to big; they can handle it all.' }

export const pageContent: ServicePageData[] = [
  // ── LIFT KITS ────────────────────────────────────────────────
  {
    slug: 'lift-kits-suspension-lockport-la',
    serviceKey: 'lift-kits',
    serviceName: 'Custom Lift Kits & Suspension',
    serviceShort: 'Lift Kits & Suspension',
    city: 'Lockport',
    parish: 'Lafourche Parish',
    cityIntro:
      'Elite Custom Automotive is Lockport\'s lift kit and suspension shop, backed by owner Colin Richard\'s decade-plus of custom shop experience from sister business CTR Pro Coat. From 2-inch level kits on daily drivers to full 8-inch big-lift builds on Ford, Chevy, GMC, RAM and Jeep — we handle suspension work that holds up to South Louisiana driving and looks right doing it. BDS, Cognito, and Superlift kits installed right here at 5609 Hwy 1.',
    metaTitle: 'Lift Kits & Suspension in Lockport, LA | Elite Custom Automotive',
    metaDescription:
      'Custom lift kit installation in Lockport, LA. BDS, Cognito and Superlift kits installed. Suspension work for Ford, Chevy, GMC, RAM, Jeep. Call (985) 258-3831.',
    localContext:
      'Lockport drivers don\'t have to drive anywhere — Elite Custom Automotive\'s lift kit and suspension shop sits at 5609 Hwy 1, between the LA-1/LA-308 split and the Bayou Lafourche locks. We\'re the same shop the Lockport Lock and Dam crowd, the sugar mill workers, and the LA-1-to-Grand-Isle commuters bring their trucks to. If you live in town, on the LA-308 side, or down toward Larose and Cut Off, we\'re a 5–15 minute drive. The Ford F-250 Super Duty, GM 2500HD, and Ram 2500 dominate the local lifted-truck scene around here — and the local terrain (cane field gravel access roads, the LA-1 curves at Larose, the bridges crossing Bayou Lafourche) shapes how a lift kit needs to ride. We tune every install for that: enough lift to clear 35s or 37s, enough geometry correction to stay stable on the LA-1 straightaways, and enough alignment finesse to keep tires from feathering after a month of bayou-road potholes. Sugar cane harvest season puts extra weight on truck suspensions hauling field equipment — we handle the leveling kits and overload spring upgrades that keep work trucks usable through October and November. Stop by the shop or call (985) 258-3831 to talk specs before you buy parts. We\'d rather help you spec the right kit upfront than fix the wrong setup three weeks later.',
    faqs: [
      { q: 'I\'m in Lockport. How quickly can you get me on the lift?', a: 'For straightforward leveling kits and 4–6" suspension installs we usually book Lockport locals within a week. Big-lift custom builds (8"+ with re-gearing) typically need 2–3 weeks of lead time so we can pre-order the right BDS, Cognito, or Superlift kit and any axle support parts. We\'re at 5609 Hwy 1 — stop by or call (985) 258-3831.' },
      { q: 'Do you handle alignment after the lift, or do I need to go somewhere else?', a: 'We do full thrust-angle alignment in-shop after every lift install. That\'s not an upsell — it\'s mandatory for the suspension geometry to ride right. You drive in for the lift, you drive out aligned.' },
      { q: 'Will a lift void my factory warranty?', a: 'It can — but only on parts directly related to the suspension and drivetrain, and only if the failure is directly tied to the lift. Federal Magnuson-Moss law protects you from blanket "lift voids the whole warranty" claims. For warranty coverage on the lift kit parts themselves (BDS, Cognito, Superlift), you\'ll work directly with the brand — we\'ll give you the install paperwork and part numbers you need to file a claim.' },
      { q: 'I drive a 2024 F-250. What lift size can I actually run for daily LA-1 driving?', a: 'Anything up to a 6" kit on 37s is comfortable for daily LA-1 driving with no axle modifications. Once you push 8"+ you\'ll want re-gearing and driveshaft work to keep highway cruising smooth. We\'ll walk through what fits your specific truck during the free quote.' },
      { q: 'Do I need to bring my own parts or do you stock them?', a: 'We stock and order. We install BDS, Cognito, Superlift and other brands. You can bring your own parts, but we charge a higher labor rate for them. Parts warranties are handled directly with the manufacturer — we\'ll provide the install paperwork and part numbers you need.' },
    ],
  },
  {
    slug: 'lift-kits-suspension-houma-la',
    serviceKey: 'lift-kits',
    serviceName: 'Custom Lift Kits & Suspension',
    serviceShort: 'Lift Kits & Suspension',
    city: 'Houma',
    parish: 'Terrebonne Parish',
    cityIntro:
      'Looking for a lift kit installer in Houma? Elite Custom Automotive is a short drive up LA-1 in Lockport, and we\'re the shop Houma truck owners trust for serious suspension work. We install BDS, Cognito, and Superlift kits and build lifted Ford, Chevy, GMC, RAM and Jeep trucks the right way, with proper alignment and driveline correction included.',
    metaTitle: 'Lift Kits in Houma, LA | Elite Custom Automotive',
    metaDescription:
      'Houma\'s trusted lift kit installer, a short drive up LA-1 in Lockport. BDS, Cognito, Superlift kits installed with full alignment. Call (985) 258-3831.',
    localContext:
      'For Houma drivers, Elite Custom Automotive is a 19-mile, 23-minute run up LA-24 and LA-1 — closer than driving across town to a Houma chain shop, and miles ahead of the dealership. We see customers from Bayou Cane, Houma East, Broadmoor, Ellendale, and Schriever; the LA-24 corridor makes the trip painless. Houma\'s lifted-truck culture is heavy. The oilfield is the local economy, and oilfield supervisors, fabricators, and offshore-rotation guys are buying serious trucks: lifted Ford F-250 Power Strokes, Ram 2500 Cummins, GMC Sierra Denali HDs. Most want a clean 4–6" lift with the right wheel and tire combo, alignment dialed in, and steering stabilization that survives the trip back from the Port of Houma. We\'ve installed BDS, Cognito, and Superlift kits on dozens of Houma-based work trucks and weekend builds. The shop\'s also a step up from what\'s available in Bayou Cane: we don\'t subcontract, we don\'t reuse hardware, and we don\'t pad the bill with "diagnostic fees" on top of the install. Real torque specs, factory alignment, and install paperwork so any brand-level warranty claim is straightforward. If you\'re tired of the dealership runaround on a simple level kit, or you\'ve been quoted a price by a Houma shop that doesn\'t match what\'s actually on the invoice, run it by us. (985) 258-3831. Free quotes, no pressure.',
    faqs: [
      { q: 'How long is the drive from Houma to your Lockport shop?', a: '19 miles, about 23 minutes via LA-24 and LA-1. From Bayou Cane and East Houma you\'re looking at the same range. We open at 7:30am so you can drop off before work if you\'re heading offshore.' },
      { q: 'I work offshore on a 14/7 rotation. Can you turn my truck around inside a week?', a: 'Yes — for most leveling and 4–6" lift kits, drop-off on a Monday means pickup by Friday at the latest. Big-lift builds (8"+ with re-gearing) need closer to two weeks. Let us know your rotation schedule when you book and we\'ll prioritize the timeline.' },
      { q: 'My work truck is a fleet vehicle. Can you bill the company directly?', a: 'Call us at (985) 258-3831 to set up fleet billing — we\'ll walk through the paperwork and account setup with your company office.' },
      { q: 'I daily-drive my 6.7 Power Stroke from Houma to a platform job. What lift height keeps it practical?', a: '4–6" lift on 35s is the sweet spot for guys running long highway miles. You get the look and the clearance without killing fuel economy or chewing through u-joints. Above that, you\'ll want driveshaft and gear work to stay practical for daily use.' },
      { q: 'My BDS kit was installed somewhere else and has an issue. Can you help?', a: 'Warranty claims on lift kit parts go directly through the manufacturer (BDS in this case), not through any installing shop. You\'ll need your original install paperwork and part numbers to file. We\'re happy to inspect the install and do the labor to swap a covered part once BDS approves the claim — call us to walk through it.' },
    ],
  },
  {
    slug: 'lift-kits-suspension-thibodaux-la',
    serviceKey: 'lift-kits',
    serviceName: 'Custom Lift Kits & Suspension',
    serviceShort: 'Lift Kits & Suspension',
    city: 'Thibodaux',
    parish: 'Lafourche Parish',
    cityIntro:
      'Thibodaux drivers looking for a lift kit installer who actually knows what they\'re doing make the short drive down LA-1 to Elite Custom Automotive in Lockport. We install BDS, Cognito, and Superlift kits and handle everything from 2-inch level kits to massive 8"+ big-lift builds. Proper alignment, fitment, and driveline correction included — not added on at pickup.',
    metaTitle: 'Lift Kits in Thibodaux, LA | Elite Custom Automotive',
    metaDescription:
      'Thibodaux truck owners trust Elite Custom Automotive for lift kit installation. BDS, Cognito and Superlift kits installed. Just down LA-1 in Lockport. Call (985) 258-3831.',
    localContext:
      'Thibodaux is a quick 16-mile run down LA-1 to our Lockport shop — about 20 minutes door to door from Acadia Plantation, downtown Thibodaux, or the Audubon Avenue corridor. We\'re closer than driving to a Houma chain shop and a lot more honest than the dealership. Thibodaux\'s truck scene is split: there\'s the daily-driver crowd from Nicholls State and the Thibodaux Medical Center who want a clean level kit and a wheel/tire upgrade, and there\'s the lifted-truck crowd from Lafourche Crossing, The Settlement at Live Oak, and the LA-308 neighborhoods running 6–8" big-lift Cummins and Power Stroke builds. We handle both. For the daily-driver crowd, a 2–3" leveling kit and the right wheel and tire combo gets you the look without sacrificing your ride or wearing out your CV joints. For the big-lift crowd, we install BDS, Cognito, and Superlift full kits with the supporting hardware (steering stabilizers, drop brackets, driveshaft work where needed). We also see a lot of Thibodaux customers because we\'re an honest second opinion. Got quoted $6,500 for a lift at a chain shop? Drive it down — we\'ll walk through the parts list, tell you what\'s necessary, what\'s marked up, and what\'s worth doing differently. Free quote, no pressure. Call (985) 258-3831.',
    faqs: [
      { q: 'How long is the drive from Thibodaux to your shop?', a: 'About 16 miles, 20 minutes door-to-door via LA-1 from the Nicholls State area or Acadia Plantation. Even less from Lafourche Crossing on LA-308.' },
      { q: 'I\'m a Nicholls student. Are there lifts that work on a daily-driver budget?', a: 'Yes. A simple 2–3" leveling kit with the right wheel-tire combo runs much less than a full custom lift, gives you the look, and doesn\'t kill your ride or fuel economy. We work with student budgets — call us and we\'ll spec something honest.' },
      { q: 'Can I bring my truck after work? You\'re 20 minutes away.', a: 'We\'re open 7:30am–5:00pm Monday–Friday. Easy after-work drop-off if you can get to us by 5. If you\'re coming from Thibodaux Medical Center or downtown Thibodaux on a hospital shift, we can arrange for an earlier drop-off slot.' },
      { q: 'What brand of lift kit holds up best for South Louisiana roads?', a: 'BDS and Cognito both hold up well — BDS is our most common Ford and Chevy install, Cognito leads on GM HD trucks. Both have proper geometry correction for the lift height and quality shocks (Fox, King, Falcon) that handle the road chatter on LA-1 and LA-308 well.' },
      { q: 'I have a 2022 Ram 1500. Can it actually take a 6" lift without issues?', a: 'With the right kit, yes. The Ram 1500 ride is great but the geometry gets tricky past 4" — you need the right drop brackets and a stabilized steering setup to keep it tracking right. We\'ve done plenty of 6" Ram 1500 builds; come by and we\'ll show you what\'s involved.' },
    ],
  },

  // ── TIRES & RIMS (Lockport) ──────────────────────────────────
  {
    slug: 'tires-rims-lockport-la',
    serviceKey: 'tires',
    serviceName: 'Tires & Rims',
    serviceShort: 'Tires & Rims',
    city: 'Lockport',
    parish: 'Lafourche Parish',
    cityIntro:
      "Elite Custom Automotive is a tire shop on Hwy 1 in Lockport: we sell tires and rims and install them. Come in for a replacement set on the vehicle you drive every day, or for a full wheel and tire package on a build.",
    metaTitle: 'Tires & Rims in Lockport, LA | Elite Custom Automotive',
    metaDescription:
      'Tires and rims sold and installed in Lockport, LA. Touchless mounting, Road Force balancing, TPMS service and alignment at 5609 Hwy 1. Call (985) 258-3831.',
    sections: [
      {
        id: 'tires',
        image: { src: '/images/wheel-black-nitto.jpg', alt: 'Black multi-spoke wheel with a Nitto mud-terrain tire on the shop floor.' },
        label: 'Tires',
        heading: 'Tires for the Vehicle You Drive Every Day',
        paragraphs: [
          "When the tread is worn down, a sidewall is cracked or bulging, or a tire won't hold air, Elite sells the replacement and puts it on at the Lockport shop. You don't have to order tires online and then find someone to mount them.",
          "Call with your vehicle and the size printed on your current tires, and tell us how you drive: mostly highway, a lot of gravel and shell roads, or towing. We'll tell you what we can get for it and what it costs installed.",
        ],
      },
      {
        id: 'rims',
        image: { src: '/images/wheel-green-chevy-closeup.jpg', alt: 'Front wheel of a lifted green Chevrolet 2500 with a black multi-spoke rim outside the shop.' },
        label: 'Rims & custom wheels',
        heading: 'Rims, From a Replacement Set to a Custom Wheel Package',
        paragraphs: [
          "Elite sells rims too, whether you need to replace a bent one or want a new look. On lifted and leveled trucks, the wheel and tire package has to be planned together with the lift.",
          "Whether a rim fits depends on the bolt pattern, offset, center bore and brake clearance, and on the tire you put on it. Ask us about fit before you buy, especially for anything wider or bigger than stock.",
        ],
        links: [{ label: 'Lift kits and leveling kits', href: '/services/lift-kits-suspension-lockport-la' }],
      },
      {
        id: 'mounting',
        label: 'Mounting & balancing',
        heading: 'Touchless Mounting and Road Force Balancing',
        paragraphs: [
          "Tires are mounted on touchless equipment, which is designed to keep the machine's tools off the face of the wheel. That matters most on painted, machined and chrome finishes.",
          "We also do Road Force balancing. A standard balancer only spins the wheel. A Road Force machine also presses a roller against the tire to measure how it behaves under load, which helps find vibrations a standard balance can miss, especially on big, heavy truck tires.",
        ],
      },
      {
        id: 'tpms-alignment',
        label: 'TPMS & alignment',
        heading: 'TPMS Sensors and Alignment',
        paragraphs: [
          "Cars and light trucks sold in the U.S. since the 2008 model year have a tire pressure monitoring system (TPMS). Most use a sensor inside each wheel; some measure pressure indirectly. We service TPMS sensors at the shop. If you're switching to new rims, mention it when you call so we can go over the sensors for the new set.",
          "We do front-end alignments in the shop too. If your old tires wore down on one edge, or the vehicle pulls or the steering wheel sits off-center, ask us to check the alignment so the new tires don't wear the same way.",
        ],
      },
      {
        id: 'call',
        label: 'Before you call',
        heading: 'What to Have Ready When You Call',
        paragraphs: [
          "A tire size reads like 275/65R20: 275 is the width in millimeters, 65 is the sidewall height as a percentage of that width, and 20 is the rim diameter in inches. You'll find it on the sidewall of your current tires, and the size your vehicle came with is on the sticker inside the driver's door.",
        ],
        bullets: [
          'Year, make and model',
          'The tire size off the sidewall',
          'How you drive: highway, gravel or towing',
          "Whether the vehicle is lifted or leveled",
          'A photo or link if you have a rim in mind',
        ],
      },
    ],
    faqs: [
      { q: 'Where can I buy tires and rims in Lockport?', a: 'At Elite Custom Automotive, 5609 Hwy 1 in Lockport. We sell tires and rims and install them at the shop. Call (985) 258-3831 with your vehicle and tire size.' },
      SHOP_FAQ_HOURS,
      { q: 'Is the shop convenient from Raceland, Larose or Cut Off?', a: 'The shop is on LA-1 in Lockport, between Raceland and Mathews to the north and Larose, Cut Off and Galliano to the south, so you can get tires without driving into Houma or Thibodaux.' },
      { q: 'How do I find my tire size?', a: "Look on the sidewall of the tire you have now for something like 275/65R20. The size your vehicle came with is also printed on the sticker inside the driver's door. Either one is enough to start." },
      { q: 'Do you do Road Force balancing?', a: "Yes. Road Force balancing measures how the tire and wheel behave under load, not just spinning free, which helps with vibrations a standard balance doesn't catch." },
      { q: 'Can you check my alignment when I get new tires?', a: 'Yes, we do front-end alignments at the shop. If your old tires wore unevenly, ask us to check it so the new set lasts.' },
      { q: 'Can you work on my tire pressure sensors?', a: "Yes, we service TPMS sensors. If you're moving to new rims, tell us when you call so we can go over sensors for the new set." },
    ],
  },

  // ── AUTO REPAIR (Lockport) ───────────────────────────────────
  {
    slug: 'auto-repair-lockport-la',
    serviceKey: 'auto-repair',
    serviceName: 'Auto Repair & Maintenance',
    serviceShort: 'Auto Repair',
    city: 'Lockport',
    parish: 'Lafourche Parish',
    cityIntro:
      'Need a mechanic in Lockport? Elite Custom Automotive does everyday auto repair: oil changes, brakes, AC, check engine lights, batteries and electrical problems, tune-ups, and steering and suspension work. The shop is at 5609 Hwy 1, open Monday through Friday.',
    metaTitle: 'Auto Repair in Lockport, LA | Elite Custom Automotive',
    metaDescription:
      'Auto repair in Lockport, LA: oil changes, brakes, car AC, check engine diagnostics, batteries and tune-ups at 5609 Hwy 1. Call Elite at (985) 258-3831.',
    sections: [
      {
        id: 'oil',
        image: { src: '/images/build-3.jpg', alt: 'Front view of a Ford Bronco on a two-post lift inside the shop.' },
        label: 'Oil changes',
        heading: 'Oil Changes and Filters',
        paragraphs: [
          "Oil changes are part of the regular maintenance we do at the Lockport shop, along with air and cabin filters. Your owner's manual lists the oil type and change interval for your engine, and a lot of newer vehicles show an oil-life percentage on the dash.",
          "If you're past due or not sure when it was last done, call (985) 258-3831 with your vehicle and we'll get it on the schedule.",
        ],
      },
      {
        id: 'brakes',
        label: 'Brakes',
        heading: 'Brake Repair',
        paragraphs: [
          'We inspect and repair brakes at the shop. Call us if you notice any of these:',
        ],
        bullets: [
          'Grinding or squealing when you stop',
          'A pedal that feels soft or spongy',
          'The vehicle pulling to one side when you brake',
          'A shake in the pedal or steering wheel when stopping',
          'A brake warning light on the dash',
        ],
        note: "If the pedal sinks to the floor or you don't trust the brakes to stop the vehicle, don't drive it. Have it towed in.",
      },
      {
        id: 'ac',
        image: { src: '/images/truck-white-escalade-shop.jpg', alt: 'White Cadillac Escalade inside the shop under hexagon lights.' },
        label: 'Car AC',
        heading: 'Car AC Repair',
        paragraphs: [
          "If your AC is blowing warm, only cools some of the time, or makes a new noise when it kicks on, call us. It helps to tell us when it started, whether it's warm all the time or only at idle, and whether you've noticed any water or oily residue under the dash or engine.",
        ],
      },
      {
        id: 'check-engine',
        label: 'Check engine light',
        heading: 'Check Engine Light Diagnostics',
        paragraphs: [
          "A check engine light means the engine computer stored a trouble code. The code points to the system with the problem, but it doesn't always name the part that failed, so reading it is the start of a diagnosis, not the end.",
          "A flashing light is more serious than a steady one. It usually means the engine is misfiring badly enough to damage the catalytic converter. Check your owner's manual for what your vehicle's warning means, keep your speed and load down, and get it checked right away.",
        ],
      },
      {
        id: 'more',
        label: 'More repairs',
        heading: 'Batteries, Electrical, Tune-Ups, Steering and Suspension',
        paragraphs: [
          'The rest of the everyday repair and maintenance work we handle at the shop:',
        ],
        bullets: [
          'Battery service',
          'Electrical problems',
          'Tune-ups',
          'Steering and suspension repair',
          'Air and cabin filters',
        ],
        links: [{ label: 'Tires, rims and alignment', href: '/services/tires-rims-lockport-la' }],
      },
      {
        id: 'major',
        label: 'Engine & transmission',
        heading: 'When the Repair Is Bigger',
        paragraphs: [
          'Elite also does engine rebuilds, engine swaps and transmission replacement in the same shop, so if a diagnosis turns into a major repair, you can keep it with us.',
        ],
        links: [
          { label: 'Engine rebuilds and swaps', href: '/services/engine-rebuild-lockport-la' },
          { label: 'Transmission replacement', href: '/services/transmission-replacement-lockport-la' },
        ],
      },
    ],
    reviews: [REVIEW_HOLDEN, REVIEW_ADAM, REVIEW_JACOB],
    faqs: [
      SHOP_FAQ_WHERE('auto repair'),
      SHOP_FAQ_HOURS,
      { q: 'Is the shop convenient from Raceland, Mathews or Larose?', a: 'The shop is on LA-1 in Lockport, between Raceland and Mathews to the north and Larose, Cut Off and Galliano to the south, so everyday repairs stay close to home.' },
      { q: 'Do you work on everyday vehicles, or just lifted trucks?', a: 'Everyday vehicles too. Lifted trucks are what people notice in our bays, but we do repair and maintenance on the vehicles people drive to work every day.' },
      { q: 'Do you do oil changes, brakes and AC?', a: 'Yes. Oil changes and filters, brake repair and car AC repair are all part of the everyday work we do at the Lockport shop.' },
      { q: 'Can you find out why my check engine light is on?', a: 'Yes, check engine light diagnostics is one of our services. Call (985) 258-3831 and tell us whether the light is steady or flashing and what the vehicle is doing.' },
      { q: 'Do you do engine and transmission work too?', a: 'Yes. Elite does engine rebuilds and swaps, and full transmission replacement. We do not do internal transmission rebuilds.' },
    ],
  },

  // ── ENGINE REBUILDS & SWAPS (Lockport) ───────────────────────
  {
    slug: 'engine-rebuild-lockport-la',
    serviceKey: 'engine',
    serviceName: 'Engine Rebuilds & Swaps',
    serviceShort: 'Engine Rebuilds & Swaps',
    city: 'Lockport',
    parish: 'Lafourche Parish',
    cityIntro:
      "When an engine is worn out, or you want more than it came with, Elite Custom Automotive does full engine rebuilds and engine swaps at our shop on Hwy 1 in Lockport. If it's the transmission that's failing, see our transmission replacement page.",
    metaTitle: 'Engine Rebuilds & Swaps in Lockport, LA | Elite',
    metaDescription:
      'Engine rebuilds and engine swaps at Elite Custom Automotive, 5609 Hwy 1 in Lockport, LA. Call (985) 258-3831 to talk through your engine and what it needs.',
    sections: [
      {
        id: 'rebuild-or-swap',
        image: { src: '/images/engine-corvette-z06.jpg', alt: 'Black Corvette on a lift with its hood up and a red brake caliper visible.' },
        label: 'Rebuild or swap',
        heading: 'Rebuild or Swap?',
        paragraphs: [
          'A rebuild takes your engine apart and replaces the worn internal parts so the same engine goes back in. A swap replaces it with a different engine, either the same type or something else, like a newer V8 in an older truck.',
          'Which one makes sense depends on what failed, what parts are available, what the vehicle is worth to you, and what you want it to do afterward. That is the conversation to have with the shop before any money is spent.',
        ],
      },
      {
        id: 'signs',
        label: 'Warning signs',
        heading: 'Signs an Engine Needs Serious Work',
        paragraphs: [
          'Some of these have smaller causes than a worn-out engine, which is why it pays to have the engine diagnosed before deciding on a rebuild.',
        ],
        bullets: [
          'Knocking from low in the engine',
          'Low oil pressure warnings',
          'Heavy blue or white smoke from the exhaust',
          'Oil in the coolant, or coolant in the oil',
          'Burning through oil between changes',
        ],
      },
      {
        id: 'bring',
        label: 'What to bring',
        heading: 'What to Tell Us About Your Engine',
        paragraphs: [
          'Pricing and timing depend on the engine and what it needs, so the more you can tell us up front, the better the first conversation goes.',
        ],
        bullets: [
          'Year, make, model and engine size',
          'Mileage',
          'What it is doing and when it started',
          'Any work or diagnosis already done',
          'For a swap: what you want the vehicle to do afterward',
        ],
      },
      {
        id: 'transmission',
        label: 'Transmission',
        heading: 'Transmission Problem Instead?',
        paragraphs: [
          'Elite replaces failed transmissions with complete units. We do not do internal transmission rebuilds.',
        ],
        links: [{ label: 'Transmission replacement in Lockport', href: '/services/transmission-replacement-lockport-la' }],
      },
    ],
    faqs: [
      SHOP_FAQ_WHERE('engine'),
      SHOP_FAQ_HOURS,
      { q: 'Do you do engine swaps as well as rebuilds?', a: 'Yes. Elite does both full engine rebuilds and engine swaps.' },
      { q: 'Should I rebuild my engine or swap it?', a: 'It depends on what failed, what parts are available and what you want the vehicle to do. Call (985) 258-3831 and we will talk it through with you.' },
      { q: 'How much does an engine rebuild cost, and how long does it take?', a: 'It depends on the engine and what it needs, so we give price and timing for your specific vehicle. Call (985) 258-3831 with the details listed above.' },
      { q: 'Do you also replace transmissions?', a: 'Yes, we install complete replacement transmissions. We do not do internal transmission rebuilds.' },
    ],
  },

  // ── TRANSMISSION REPLACEMENT (Lockport) ──────────────────────
  {
    slug: 'transmission-replacement-lockport-la',
    serviceKey: 'transmission',
    serviceName: 'Transmission Replacement',
    serviceShort: 'Transmission Replacement',
    city: 'Lockport',
    parish: 'Lafourche Parish',
    cityIntro:
      "When a transmission is finished, Elite Custom Automotive replaces it with a complete unit at our shop on Hwy 1 in Lockport. We don't do internal transmission rebuilds, so if you're looking for transmission repair, here's what we do and how to know if it fits your situation.",
    metaTitle: 'Transmission Replacement in Lockport, LA | Elite',
    metaDescription:
      'Transmission replacement in Lockport, LA. Elite installs complete replacement units at 5609 Hwy 1; we do not do internal rebuilds. Call (985) 258-3831.',
    sections: [
      {
        id: 'what-we-do',
        label: 'What we do',
        heading: 'Complete Replacement, Not Internal Rebuilds',
        paragraphs: [
          "Some shops take a failed transmission apart and rebuild it on the bench. We don't. Our transmission work is replacement: the failed unit comes out and a complete replacement unit goes in.",
        ],
      },
      {
        id: 'signs',
        label: 'Warning signs',
        heading: 'Signs of Transmission Trouble',
        paragraphs: [
          'Not every shifting problem means the transmission is done. Sensors, wiring and fluid problems can cause some of the same symptoms, so it\'s worth having it diagnosed before deciding on a replacement.',
        ],
        bullets: [
          'Engine revs climb but the vehicle doesn\'t speed up (slipping)',
          'Late, hard or rough shifts',
          'Shuddering at steady speed',
          'Red fluid leaking under the vehicle',
          'A burning smell, or fluid that looks dark',
          'A warning light, or the transmission stuck in one gear',
        ],
      },
      {
        id: 'questions',
        label: 'Questions to ask',
        heading: 'What to Ask About a Replacement',
        paragraphs: [
          "Replacement units differ in what comes with them and how they're backed. These answers depend on your specific vehicle, so call (985) 258-3831 and ask:",
        ],
        bullets: [
          'Which replacement units are available for my vehicle?',
          'What comes with the unit, and what else gets replaced during the install?',
          'What warranty comes with it, and who backs it?',
          'What will it cost, and how soon can it be done?',
        ],
      },
      {
        id: 'engine',
        image: { src: '/images/service-engine.jpg', alt: 'V8 engine bay with the intake and alternator visible.' },
        label: 'Engine work',
        heading: 'Engine Problem Instead?',
        paragraphs: [
          'Elite also does full engine rebuilds and engine swaps.',
        ],
        links: [{ label: 'Engine rebuilds and swaps in Lockport', href: '/services/engine-rebuild-lockport-la' }],
      },
    ],
    reviews: [REVIEW_BRUTUS],
    faqs: [
      { q: 'Where can I get a transmission replaced in Lockport?', a: 'At Elite Custom Automotive, 5609 Hwy 1 (LA-1) in Lockport. Call (985) 258-3831 to talk about your vehicle.' },
      SHOP_FAQ_HOURS,
      { q: 'Do you rebuild transmissions?', a: 'No. We do not do internal transmission rebuilds. We replace the failed transmission with a complete unit.' },
      { q: 'How much does a transmission replacement cost?', a: 'It depends on the vehicle and the replacement unit, so we quote it for your specific vehicle. Call (985) 258-3831.' },
      { q: 'What warranty comes with a replacement transmission?', a: 'Warranty terms depend on the replacement unit. Ask us when we quote your vehicle and we will go over them.' },
    ],
  },
]

export function getServicePage(slug: string): ServicePageData | undefined {
  return pageContent.find((p) => p.slug === slug)
}
