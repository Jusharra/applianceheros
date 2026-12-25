export interface Faq {
  q: string
  a: string
}

export interface City {
  slug: string
  name: string
  state: string
  region: string
  /** Placeholder until the city's tracking number is ready (555-01xx never connects). */
  phoneDisplay: string
  phoneTel: string
  zipExample: string
  lat: number
  lng: number
  radiusMiles: number
  areas: string[]
  local: { heading: string; body: string; points: string[] }
  /** One local paragraph per service slug, so city pages are not copies of each other. */
  serviceNotes: Record<string, string>
  faqs: Faq[]
}

export const cities: City[] = [
  {
    slug: 'springfield-mo',
    name: 'Springfield',
    state: 'MO',
    region: 'the Ozarks',
    phoneDisplay: '(417) 555-0100',
    phoneTel: '+14175550100',
    zipExample: '65802',
    lat: 37.209,
    lng: -93.2923,
    radiusMiles: 10,
    areas: ['Downtown Springfield', 'Rountree', 'Phelps Grove', 'Galloway Village', 'North Springfield', 'Southwest Springfield'],
    local: {
      heading: 'Water Heaters in Springfield Homes',
      body: 'Springfield has everything from older houses near Rountree and Phelps Grove to newer builds on the southwest side. The age of the home often decides where the water heater sits, how it is vented, and how much room there is to work, so the right fix starts with a look at the space.',
      points: [
        'Older homes can have tight basements, crawl spaces or closets around the tank',
        'Sediment builds up at the bottom of a tank and can cause popping or rumbling',
        'Cold snaps make a struggling heater show its age quickly',
        'Units in a garage or crawl space need their pipes protected from freezing',
      ],
    },
    serviceNotes: {
      'water-heater-installation': 'A Springfield install starts with the space. An older home near Phelps Grove may have a narrow stairway or a low crawl space, while a newer garage has room for a larger tank or a heat pump unit. Fuel, venting and drain location are checked before a unit is recommended.',
      'water-heater-repair': 'Popping, rumbling or slow recovery often points to sediment in the bottom of the tank. A Springfield repair visit checks for that first, along with the heating elements or burner, the thermostat, and any fittings in a crawl space where a slow drip can go unseen.',
      'water-heater-replacement': 'If you have just bought an older Springfield home, check the date on the water heater label. A tank past 10 years old is worth replacing on your own schedule instead of during a cold snap. It is also a good time to fix old venting or add a drain pan.',
      'water-heater-maintenance': 'A yearly flush clears out the sediment that makes a tank noisy and slow. For Springfield homes with a unit in a crawl space or garage, the visit is also a chance to check pipe insulation before winter, along with the anode rod and relief valve.',
      'emergency-water-heater-replacement': 'If a tank bursts in a Springfield basement or crawl space, close the cold water valve above it and turn off the power or gas. If you cannot reach it safely, shut off the main water supply to the house, then call.',
    },
    faqs: [
      { q: 'Why does my water heater make a popping noise?', a: 'It is usually sediment at the bottom of the tank. Water trapped underneath heats up and bubbles through it. A flush often helps, but an older tank with heavy buildup may be close to the end of its life.' },
      { q: 'Can a water heater in a crawl space be replaced?', a: 'Usually, yes. A low crawl space may need a shorter tank or a tankless unit. Tell us where the unit is when you book so the right replacement can be planned.' },
      { q: 'Which parts of Springfield do you cover?', a: 'We cover Springfield, including Downtown, Rountree, Phelps Grove, Galloway Village, and the north and southwest sides. Not sure about your address? Ask us.' },
    ],
  },
  {
    slug: 'topeka-ks',
    name: 'Topeka',
    state: 'KS',
    region: 'the Kansas River valley',
    phoneDisplay: '(785) 555-0100',
    phoneTel: '+17855550100',
    zipExample: '66603',
    lat: 39.0473,
    lng: -95.6752,
    radiusMiles: 10,
    areas: ['Downtown Topeka', 'Potwin', 'College Hill', 'Oakland', 'North Topeka', 'Southwest Topeka'],
    local: {
      heading: 'Water Heaters and Topeka\'s Hot and Cold Seasons',
      body: 'Topeka gets hot summers and freezing winters, and a water heater feels the difference. Incoming water is much colder in January than in July, so a unit that seems fine in summer can run out of hot water in winter. Many homes keep the unit in the basement, where a slow leak is easy to miss.',
      points: [
        'Colder incoming water means longer waits for hot water in winter',
        'A basement tank can leak for a while before anyone notices',
        'Tankless units should be sized for January, not for an average day',
        'Older homes may have venting that no longer suits a new unit',
      ],
    },
    serviceNotes: {
      'water-heater-installation': 'Sizing matters in Topeka because winter water comes in much colder than summer water. A tankless unit chosen for July may struggle in January. Tank size, recovery rate and venting are worked out before the install, especially in older homes around Potwin and College Hill.',
      'water-heater-repair': 'If hot water runs short every winter, the heater may simply be working harder. If the change is sudden, a failed element, a worn dip tube or a burner problem is more likely. A Topeka repair visit starts by telling these apart, then checks the basement floor for signs of a slow leak.',
      'water-heater-replacement': 'Fall is a good time to replace an aging water heater in Topeka. A tank past 10 years old will work its hardest in January, and planning ahead gives you time to compare a larger tank with a tankless unit sized for winter.',
      'water-heater-maintenance': 'Book a yearly flush before cold weather arrives in Topeka. Clearing out sediment helps the unit recover faster when incoming water is at its coldest. The visit also covers the anode rod, the relief valve and a check around the base of the tank for moisture.',
      'emergency-water-heater-replacement': 'If a tank fails in a Topeka basement, close the cold water valve, turn off the power or gas, and move anything stored nearby. Stay out of standing water if it is near outlets or electrical equipment, then call.',
    },
    faqs: [
      { q: 'Why do I run out of hot water faster in winter in Topeka?', a: 'Incoming water is colder in winter, so the heater needs longer to bring it up to temperature. If it has suddenly become much worse, a heating element, dip tube or sediment buildup may be the cause.' },
      { q: 'Will a tankless water heater keep up with a Kansas winter?', a: 'Yes, if it is sized for winter. The colder the incoming water, the less hot water a tankless unit can deliver per minute, so the unit has to be chosen for January conditions.' },
      { q: 'Which parts of Topeka do you cover?', a: 'We cover Topeka, including Downtown, Potwin, College Hill, Oakland, North Topeka and the southwest side. Not sure about your address? Ask us.' },
    ],
  },
  {
    slug: 'columbia-mo',
    name: 'Columbia',
    state: 'MO',
    region: 'Mid-Missouri',
    phoneDisplay: '(573) 555-0100',
    phoneTel: '+15735550100',
    zipExample: '65201',
    lat: 38.9517,
    lng: -92.3341,
    radiusMiles: 10,
    areas: ['Downtown Columbia', 'East Campus', 'Benton-Stephens', 'Old Southwest', 'North Columbia', 'Southwest Columbia'],
    local: {
      heading: 'Water Heaters for Columbia Homes and Rentals',
      body: 'Columbia is a college town, with plenty of rentals and shared houses near campus alongside family homes across the city. A house full of roommates uses hot water very differently from a couple, so the number of people matters as much as the size of the house.',
      points: [
        'Shared houses can need a larger tank or a faster recovery rate',
        'Rentals often go without a yearly check between tenants',
        'In subdivisions built around the same time, original units often wear out together',
        'Tenants may not know where the water shutoff is, so label it',
      ],
    },
    serviceNotes: {
      'water-heater-installation': 'In Columbia, the right size depends on who lives there. Four roommates showering before class need more hot water than a family home of the same size. The number of people, the space, the fuel and the venting are all checked before a tank or tankless unit is recommended.',
      'water-heater-repair': 'If a Columbia rental keeps running out of hot water, the heater may be too small for the number of people using it, not broken. A repair visit checks the elements or burner, thermostat and dip tube, then looks at whether the tank suits the household.',
      'water-heater-replacement': 'Landlords in Columbia can save trouble by replacing an old tank between leases instead of in the middle of one. For homeowners in newer subdivisions, if your neighbors are replacing their original water heaters, yours is probably about the same age.',
      'water-heater-maintenance': 'For rentals in Columbia, the gap between tenants is a handy time for a yearly service. It covers the flush, anode rod and relief valve, and it is a good time to label the water and power shutoffs for whoever moves in next.',
      'emergency-water-heater-replacement': 'If you rent in Columbia and the water heater is leaking, close the cold water valve above it, turn off the power or gas if you can do it safely, and call your landlord. Owners and landlords can call us to arrange a replacement.',
    },
    faqs: [
      { q: 'What size water heater does a shared house in Columbia need?', a: 'It depends on how many people shower close together. A larger tank, a faster recovery rate or a tankless unit can all work. Tell us how many people live there when you book.' },
      { q: 'I rent my home. Can I book a water heater repair?', a: 'Check with your landlord first, since the water heater usually belongs to them. We can give a landlord a price for the work.' },
      { q: 'Which parts of Columbia do you cover?', a: 'We cover Columbia, Missouri, including Downtown, East Campus, Benton-Stephens, Old Southwest, and the north and southwest sides. Not sure about your address? Ask us.' },
    ],
  },
]

/** Questions people ask about each service. {city} is filled in per page. */
export const serviceFaqs: Record<string, Faq[]> = {
  'water-heater-installation': [
    { q: 'Can I switch from a tank to a tankless water heater?', a: 'Usually yes. A tankless unit may need a larger gas line, new venting or an electrical upgrade, and all of these are checked before you get a quote.' },
    { q: 'How long does a water heater installation take in {city}?', a: 'A standard tank swap usually takes a few hours. Tankless conversions and fuel changes take longer.' },
  ],
  'water-heater-repair': [
    { q: 'What causes no hot water?', a: 'The most common causes are a failed heating element or thermostat on an electric unit, a pilot or ignition problem on a gas unit, or a tripped breaker.' },
    { q: 'Should I repair or replace my water heater?', a: 'If the unit is under about 8 years old and the problem is a part such as a thermostat or element, repair is usually the better value. If the tank itself is leaking or is past 10 to 12 years old, replacement usually makes more sense.' },
  ],
  'water-heater-replacement': [
    { q: 'Can my water heater be replaced the same day in {city}?', a: 'In most cases, yes. Call early, and tell us whether your unit is tank or tankless and gas or electric so the right replacement can be ready.' },
    { q: 'How long does a water heater last?', a: 'Most tank water heaters last about 8 to 12 years. Tankless units often last longer with regular descaling.' },
  ],
  'water-heater-maintenance': [
    { q: 'How often should a water heater be flushed?', a: 'About once a year is common guidance, and more often in areas with hard water.' },
    { q: 'Can maintenance prevent a water heater from failing?', a: 'It cannot make an old tank last forever, but flushing and replacing a worn anode rod can add years to a tank.' },
  ],
  'emergency-water-heater-replacement': [
    { q: 'My water heater is leaking. What should I do first?', a: 'Turn off the power or gas to the unit and close the cold water valve above it, then call us. If the leak is from the tank body, the tank has failed and needs to be replaced.' },
    { q: 'What if I smell gas near my water heater?', a: 'Leave the building right away without touching switches, then call your gas utility or 911 from outside. Do not try to relight the unit.' },
  ],
}

export function getCity(slug: string | undefined): City | undefined {
  return cities.find((c) => c.slug === slug)
}
