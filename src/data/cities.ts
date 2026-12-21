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
    slug: 'savannah-ga',
    name: 'Savannah',
    state: 'GA',
    region: 'the Coastal Empire',
    phoneDisplay: '(912) 555-0100',
    phoneTel: '+19125550100',
    zipExample: '31401',
    lat: 32.0809,
    lng: -81.0912,
    radiusMiles: 25,
    areas: ['Downtown & Historic District', 'Southside', 'Midtown', 'Garden City', 'Pooler', 'Wilmington Island'],
    local: {
      heading: 'Water Heaters and Savannah\'s Coastal Air',
      body: 'Humidity and salt air are tough on metal, and a water heater sitting in a garage, utility closet or outdoor enclosure takes the brunt of it. From older homes near the Historic District to newer builds in Pooler, the right fix depends on where the unit sits as much as how old it is.',
      points: [
        'Rust on fittings and burner parts shows up sooner in damp, salty air',
        'Heavy condensation in summer can look like a leak, or hide a real one',
        'Older homes often have tight closets with little room around the tank',
        'A water heater that has been under flood water should not be restarted until it is inspected',
      ],
    },
    serviceNotes: {
      'water-heater-installation': 'Where the unit goes matters in Savannah. A garage or outdoor closet near the marsh means more moisture and more corrosion, so location, drain pan and venting are checked before a unit is recommended. Incoming water stays fairly mild on the coast, which also makes a whole-home tankless unit easier to size here than in colder states.',
      'water-heater-repair': 'Around Savannah and Wilmington Island, corrosion is one of the first things to look for when a unit loses heat. Salt and humidity wear on burner assemblies, fittings and electrical connections. In older downtown homes, a tank tucked in a tight closet can also drip for weeks before anyone notices.',
      'water-heater-replacement': 'If the jacket or fittings are already rusting in Savannah\'s coastal air, a repair may only buy a little time. Replacement is a good moment to rethink the location, add a drain pan, or move to a tankless unit that takes up less space in an older home.',
      'water-heater-maintenance': 'A yearly visit in Savannah should look at the outside of the tank as well as the inside. Along with the sediment flush and anode rod check, fittings and venting are checked for corrosion, and summer condensation is told apart from a slow leak.',
      'emergency-water-heater-replacement': 'Storm season adds a second kind of emergency in Savannah. If your water heater has been under flood water, leave it off, even if it looks fine once it dries. For a burst tank, shut off the cold water valve and the power or gas, then call.',
    },
    faqs: [
      { q: 'Does salt air shorten the life of a water heater in Savannah?', a: 'It can. Moist, salty air speeds up rust on fittings, burner parts and the outer jacket, especially when the unit is in a garage or outdoor closet. A yearly check helps catch it early.' },
      { q: 'Is water around my tank always a leak?', a: 'No. In humid Savannah summers, cold incoming water can cause condensation on the tank. If the puddle comes back after the tank has fully heated, or you see rust, have it checked.' },
      { q: 'Do you cover Pooler and Garden City?', a: 'Yes. We cover Savannah, Pooler, Garden City, Wilmington Island and nearby neighborhoods, roughly 25 miles around the city.' },
    ],
  },
  {
    slug: 'fargo-nd',
    name: 'Fargo',
    state: 'ND',
    region: 'the Red River Valley',
    phoneDisplay: '(701) 555-0100',
    phoneTel: '+17015550100',
    zipExample: '58102',
    lat: 46.8772,
    lng: -96.7898,
    radiusMiles: 25,
    areas: ['Downtown Fargo', 'South Fargo', 'North Fargo', 'West Fargo', 'Horace', 'Moorhead'],
    local: {
      heading: 'Water Heaters and Fargo Winters',
      body: 'In a Fargo winter, the water coming into your home is far colder than it is in July, and your water heater has to make up the difference every time you turn on a tap. A unit that keeps up in summer can fall behind in January, and losing hot water during a cold snap is more than an inconvenience.',
      points: [
        'Colder incoming water means longer recovery times all winter',
        'Tankless units need to be sized for winter, not for an average day',
        'Sidewall vents can be blocked by drifting snow and shut the unit down',
        'Many units sit in basements, where a slow leak can reach finished space',
      ],
    },
    serviceNotes: {
      'water-heater-installation': 'Sizing is the big question in Fargo. A tankless unit that easily runs two showers in a warm state may only manage one here in January, because it has to raise much colder water to the same temperature. Tank size, recovery rate and a vent location that stays clear of snow are all worked out before the install.',
      'water-heater-repair': 'If your hot water runs out faster in January than in July, the unit may not be broken. It is heating much colder water. But if the change is sudden, a failed element, a worn dip tube or a vent blocked by snow are common causes, and a Fargo repair visit starts by telling these apart.',
      'water-heater-replacement': 'The best time to replace an aging water heater in Fargo is before the first hard freeze. A tank that is past 10 years old and struggling in October will be working its hardest in January. Planning ahead gives you time to compare a larger tank with a tankless unit sized for winter.',
      'water-heater-maintenance': 'Early fall is a smart time for a flush in Fargo. Clearing out sediment before winter helps the unit recover faster when incoming water is at its coldest. The visit also covers the anode rod, the relief valve, and the vent that needs to stay clear once snow arrives.',
      'emergency-water-heater-replacement': 'No hot water during a Fargo cold snap needs a fast answer. Check first that snow has not blocked an outside vent, which can shut a unit down. If a basement tank has burst, close the cold water valve, turn off the power or gas, and move anything stored nearby.',
    },
    faqs: [
      { q: 'Why do I run out of hot water faster in winter in Fargo?', a: 'Incoming water is much colder in winter, so the heater needs longer to bring it up to temperature. If it has suddenly become much worse, a heating element, dip tube or sediment buildup may be the cause.' },
      { q: 'Do tankless water heaters work in North Dakota?', a: 'Yes, if they are sized for winter. The colder the incoming water, the less hot water a tankless unit can deliver per minute, so the unit has to be chosen for January conditions.' },
      { q: 'Do you cover West Fargo and Moorhead?', a: 'Yes. We cover Fargo, West Fargo, Horace, Moorhead and nearby neighborhoods, roughly 25 miles around the city.' },
    ],
  },
  {
    slug: 'columbia-sc',
    name: 'Columbia',
    state: 'SC',
    region: 'the Midlands',
    phoneDisplay: '(803) 555-0100',
    phoneTel: '+18035550100',
    zipExample: '29201',
    lat: 34.0007,
    lng: -81.0348,
    radiusMiles: 25,
    areas: ['Downtown Columbia', 'Forest Acres', 'Northeast Columbia', 'West Columbia & Cayce', 'Lexington', 'Irmo'],
    local: {
      heading: 'Water Heaters in Columbia Homes',
      body: 'Water heaters in the Midlands turn up in all kinds of places: garages, crawl spaces, attics and upstairs closets. Each one changes how a leak shows itself and how a replacement gets done. Long, hot summers also make a warm garage a good home for an efficient heat pump unit.',
      points: [
        'Crawl space units can leak for a long time before anyone sees it',
        'Attic and upstairs units need a working drain pan and drain line',
        'Warm garages suit heat pump water heaters, which draw heat from the air',
        'In subdivisions built around the same time, original units often wear out together',
      ],
    },
    serviceNotes: {
      'water-heater-installation': 'In Columbia, the install depends on the spot. A crawl space limits tank height, an attic needs a drain pan and a clear drain line, and a warm garage opens the door to a heat pump unit. The space is measured and checked first, so the new unit fits and can be serviced later.',
      'water-heater-repair': 'When a water heater in a Columbia crawl space or attic starts leaking, the first sign is often a stain, a soft floor or a higher water bill, not a puddle beside the tank. A repair visit checks the pan, the drain line and the area around the unit as well as the heater itself.',
      'water-heater-replacement': 'Neighborhoods around Lexington, Irmo and Northeast Columbia have many homes that were built within a few years of each other. If your neighbors are replacing their original water heaters, yours is probably about the same age. Check the date on the label and plan ahead.',
      'water-heater-maintenance': 'Out of sight is the main maintenance problem in Columbia. A unit in a crawl space or attic rarely gets looked at between visits. The yearly service covers the flush, anode rod and relief valve, and also makes sure the drain pan and drain line would catch a leak.',
      'emergency-water-heater-replacement': 'A tank that fails in a Columbia attic or upstairs closet can damage the ceiling below within minutes. Close the cold water valve, turn off the power or gas, and call. If you cannot reach the unit safely, shut off the main water supply to the house.',
    },
    faqs: [
      { q: 'My water heater is in the crawl space. Can it still be replaced?', a: 'Usually, yes. Crawl space units often need a shorter tank or a tankless unit. Tell us where the unit is when you book so the right replacement can be planned.' },
      { q: 'Is a heat pump water heater a good fit in Columbia?', a: 'Often. These units pull heat from the surrounding air, so they do well in a warm garage with enough space around them. They are not a good fit for a small, closed closet.' },
      { q: 'Do you cover Lexington and Irmo?', a: 'Yes. We cover Columbia, Forest Acres, West Columbia, Cayce, Lexington, Irmo and nearby neighborhoods, roughly 25 miles around the city.' },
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
