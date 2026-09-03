export interface PricingTier {
  label: string
  price: string
  unit: string
  description: string
  highlight?: boolean
}

export interface ServiceData {
  slug: string
  name: string
  tagline: string
  photo: string
  metaTitle: string
  metaDescription: string
  startingAt: number
  pricingTiers?: PricingTier[]
  trialOffer?: string
  issuesLabel?: string
  issuesHeading?: string
  commonIssues: string[]
  problem: {
    heading: string
    body: string
    points: string[]
  }
  whoItsFor: {
    heading: string
    body: string
    audience: string[]
  }
  results: {
    heading: string
    body: string
    outcomes: string[]
  }
}

export const services: ServiceData[] = [
  {
    slug: 'water-heater-installation',
    name: 'Water Heater Installation',
    tagline: 'New tank or tankless water heater — installed right the first time, gas or electric.',
    photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Water Heater Installation in Fresno, CA | Central Valley Appliance Hero\'s',
    metaDescription: 'Tank & tankless water heater installation in Fresno, Clovis, Visalia & the Central Valley. Gas or electric, code-compliant, licensed & insured. Call (661) 724-7085.',
    startingAt: 999,
    issuesLabel: 'Installation Options',
    issuesHeading: 'Water Heater Installation Options We Offer',
    pricingTiers: [
      {
        label: 'Tank – Electric',
        price: '$999',
        unit: 'starting at',
        description: '40–50 gallon electric tank installation, including haul-away of your old unit.',
      },
      {
        label: 'Tank – Gas',
        price: '$1,199',
        unit: 'starting at',
        description: '40–50 gallon gas tank installation with code-compliant venting and a gas line safety check.',
        highlight: true,
      },
      {
        label: 'Tankless – Electric',
        price: '$2,499',
        unit: 'starting at',
        description: 'Electric tankless conversion or replacement — endless hot water, smaller footprint.',
      },
      {
        label: 'Tankless – Gas',
        price: '$2,899',
        unit: 'starting at',
        description: 'Gas tankless conversion or replacement, including venting and gas line upgrade if needed.',
        highlight: true,
      },
    ],
    commonIssues: [
      'New construction installation',
      'Upgrading from tank to tankless',
      'Old unit removal & haul-away',
      'Gas line & venting upgrades',
      'Permit-ready, code-compliant install',
      'Electric-to-gas or gas-to-electric conversion',
    ],
    problem: {
      heading: 'The Wrong Install Costs You Twice',
      body: 'A water heater installation looks simple until it isn\'t — an undersized tank, a miscalculated vent run, or an unlicensed gas connection can turn a routine upgrade into a safety hazard or a voided warranty. In the Central Valley, permit and code requirements add another layer that DIY installs and unlicensed handymen frequently get wrong.',
      points: [
        'A miscalculated gas line or vent run is a carbon monoxide risk',
        'An undersized water heater means you\'ll run out of hot water — every day',
        'Improper installation can void your manufacturer\'s warranty on day one',
        'Unpermitted work can complicate a home sale or insurance claim later',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We install tank and tankless water heaters for homeowners, property managers, and contractors across Fresno, Clovis, Visalia, and the Central Valley.',
      audience: [
        'Homeowners replacing an aging or failed water heater',
        'Anyone upgrading from a tank to a space-saving tankless unit',
        'New construction and remodel projects needing a first-time install',
        'Property managers standardizing units across rental properties',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We size, permit, and install your new water heater correctly the first time — so it\'s safe, efficient, and covered under warranty.',
      outcomes: [
        'Free on-site assessment to size the right unit for your household',
        'Licensed, code-compliant installation with permit handling',
        'Old water heater removal and haul-away included',
        'Full system test — temperature, pressure, and leak check before we leave',
        'Manufacturer warranty registration so you\'re covered from day one',
      ],
    },
  },
  {
    slug: 'water-heater-repair',
    name: 'Water Heater Repair',
    tagline: 'No hot water? Leaking? We diagnose and fix tank & tankless water heaters fast.',
    photo: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Water Heater Repair in Fresno, CA | Central Valley Appliance Hero\'s',
    metaDescription: 'Fast water heater repair in Fresno, Clovis, Visalia & the Central Valley. No hot water, leaks, pilot light issues — same-day service. Call (661) 724-7085.',
    startingAt: 165,
    issuesHeading: 'Common Water Heater Repairs We Handle',
    commonIssues: [
      'No hot water at all',
      'Water heater leaking',
      'Pilot light won\'t stay lit',
      'Rusty or discolored water',
      'Popping or rumbling noises',
      'Water not hot enough',
    ],
    problem: {
      heading: 'A Water Heater Problem Rarely Fixes Itself',
      body: 'A pilot light that won\'t stay lit or a faint rumbling sound seems minor — until it isn\'t. Small water heater issues compound quickly: sediment buildup turns into a failed heating element, a slow drip becomes a flooded garage. Catching the problem early is almost always cheaper than waiting for a full failure.',
      points: [
        'A slow leak today can mean a flooded garage or closet tomorrow',
        'Rumbling or popping noises signal sediment buildup that shortens tank life',
        'Rusty water can mean your tank is corroding from the inside out',
        'A pilot light that won\'t stay lit is often a $20 part — not a $2,000 replacement',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair tank and tankless water heaters for households and property owners across Fresno, Clovis, Visalia, and the Central Valley.',
      audience: [
        'Homeowners with no hot water and a house full of people waiting',
        'Anyone noticing a leak, puddle, or rust around their water heater',
        'Landlords needing a fast, documented repair for a tenant',
        'Renters who need a professional diagnosis before calling their landlord',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll diagnose the real problem the first time and get your hot water back — without pushing you toward a replacement you don\'t need.',
      outcomes: [
        'Same-day or next-day diagnosis in most cases',
        'Repair of thermocouples, heating elements, gas valves, and more',
        'Honest advice on repair vs. replace — we won\'t upsell you',
        'Upfront pricing before any work begins',
        '90-day parts and labor warranty on every repair',
      ],
    },
  },
  {
    slug: 'water-heater-replacement',
    name: 'Water Heater Replacement',
    tagline: 'Aging unit costing more to repair than it\'s worth? Get a straightforward replacement — tank or tankless.',
    photo: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Water Heater Replacement in Fresno, CA | Central Valley Appliance Hero\'s',
    metaDescription: 'Water heater replacement in Fresno, Clovis, Visalia & the Central Valley. Tank or tankless, same-day scheduling, free repair-vs-replace assessment. Call (661) 724-7085.',
    startingAt: 999,
    issuesLabel: 'Signs You Need Replacement',
    issuesHeading: 'Signs Your Water Heater Needs Replacing',
    pricingTiers: [
      {
        label: 'Tank – Electric',
        price: '$999',
        unit: 'starting at',
        description: 'Straight-swap replacement of a 40–50 gallon electric tank, including old unit haul-away.',
      },
      {
        label: 'Tank – Gas',
        price: '$1,199',
        unit: 'starting at',
        description: 'Straight-swap replacement of a 40–50 gallon gas tank, including a code-compliance check.',
        highlight: true,
      },
      {
        label: 'Tankless – Electric',
        price: '$2,499',
        unit: 'starting at',
        description: 'Replace an aging tank with an electric tankless unit — or swap a failing tankless for a new one.',
      },
      {
        label: 'Tankless – Gas',
        price: '$2,899',
        unit: 'starting at',
        description: 'Replace an aging tank with a gas tankless unit — or swap a failing tankless for a new one.',
        highlight: true,
      },
    ],
    commonIssues: [
      'Unit is 10+ years old',
      'Rust-colored water or rust on the tank',
      'Rising energy bills from declining efficiency',
      'Two or more repairs in the last year',
      'Leaking at the tank seams (not just a fitting)',
      'Not enough hot water for your household size',
    ],
    problem: {
      heading: 'How Do You Know It\'s Time to Replace, Not Repair?',
      body: 'Most water heaters last 8–12 years. Past that point, every repair is a bet against a unit that\'s already on borrowed time — and the math often doesn\'t favor another repair. Knowing when to stop repairing and start replacing saves money and avoids getting stuck without hot water when the unit finally gives out on its own schedule.',
      points: [
        'A water heater past 10 years old is a failure risk regardless of how it\'s running today',
        'Paying for a second or third repair in a year usually costs more than replacing outright',
        'Rust in your hot water means the tank itself is corroding — no repair fixes that',
        'A unit that\'s undersized for your household wastes money on repairs that won\'t solve the real problem',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We replace aging tank and tankless water heaters for homeowners and property managers across Fresno, Clovis, Visalia, and the Central Valley — before they fail, not just after.',
      audience: [
        'Homeowners with a water heater 10+ years old that\'s still limping along',
        'Anyone who\'s paid for multiple repairs in the past year',
        'Homeowners wanting to upgrade to tankless before their old tank fails',
        'Property managers proactively replacing aging units across their portfolio',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'A free, honest assessment of whether to repair or replace — and if it\'s time to replace, a new unit installed on your schedule, not an emergency one.',
      outcomes: [
        'Free on-site repair-vs-replace assessment — no pressure either way',
        'Same-day or next-day replacement scheduling available',
        'Right-sized unit recommendation based on your household or property',
        'Old water heater removal and haul-away included',
        'Manufacturer warranty registration on your new unit',
      ],
    },
  },
  {
    slug: 'water-heater-maintenance',
    name: 'Water Heater Maintenance',
    tagline: 'Extend the life of your water heater — residential & commercial programs available.',
    photo: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Water Heater Maintenance in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Professional water heater maintenance for homeowners, property managers & commercial properties in Fresno & the Central Valley. Residential $120 flat. Call (661) 724-7085.',
    startingAt: 89,
    trialOffer: 'Not sure if our maintenance program is right for your properties? Let us service 1 to 5 units at no obligation — see the results firsthand before committing to a full program.',
    issuesHeading: 'What Our Maintenance Visit Covers',
    pricingTiers: [
      {
        label: 'Residential Homeowner',
        price: '$120',
        unit: 'flat rate',
        description: 'Complete water heater maintenance for your home. One visit, one price — no surprises.',
      },
      {
        label: 'Property Management',
        price: '$89',
        unit: 'per unit',
        description: 'Per-unit pricing for residential rental properties. Ideal for landlords managing multiple units.',
        highlight: true,
      },
      {
        label: 'Commercial',
        price: '$175',
        unit: 'per unit',
        description: 'Commercial-grade water heater maintenance for businesses, offices, and mixed-use properties.',
      },
      {
        label: 'Annual Contract',
        price: '$79',
        unit: 'per unit / year',
        description: 'Best value for property managers. Lock in our lowest rate with an annual maintenance agreement.',
        highlight: true,
      },
    ],
    commonIssues: [
      'Sediment buildup reducing efficiency',
      'Anode rod corrosion shortening heater life',
      'Pressure relief valve wear',
      'Thermostat drift causing energy waste',
      'Pilot light or igniter issues',
      'Mineral scale in high-TDS water areas',
    ],
    problem: {
      heading: 'An Unmaintained Water Heater Costs You More Every Month',
      body: 'Most homeowners and property managers don\'t think about their water heaters until they fail — and by then, the damage is done. Sediment buildup, corroded anode rods, and worn pressure valves don\'t just shorten the life of a unit; they drive up energy bills and increase the risk of leaks or complete failure. In the Central Valley\'s hard water conditions, water heaters degrade faster than average.',
      points: [
        'Sediment buildup can reduce water heater efficiency by 25–50%, driving up gas or electricity costs',
        'A corroded anode rod is the #1 cause of premature tank failure — replacement is a fraction of the cost of a new unit',
        'For property managers, one emergency water heater failure and tenant claim can cost thousands',
        'Hard water in the Central Valley accelerates scale buildup — making routine maintenance essential',
      ],
    },
    whoItsFor: {
      heading: 'Who This Service Is For',
      body: 'Our water heater maintenance program is built for homeowners who want to protect their investment, and property managers who need a scalable, cost-effective solution across multiple units.',
      audience: [
        'Homeowners in Fresno, Clovis, Visalia & surrounding cities',
        'Residential property managers and landlords with multiple units',
        'Commercial property owners — offices, retail, mixed-use',
        'Anyone who hasn\'t had their water heater serviced in the last 12 months',
        'Property management companies looking to add preventive maintenance to their program',
      ],
    },
    results: {
      heading: 'What You Get From Our Maintenance Program',
      body: 'A properly maintained water heater lasts years longer, runs more efficiently, and is far less likely to fail at the worst possible moment.',
      outcomes: [
        'Full sediment flush to restore heating efficiency and reduce energy costs',
        'Anode rod inspection and replacement to prevent tank corrosion',
        'Pressure relief valve test to ensure safe operation',
        'Thermostat calibration for consistent, efficient hot water',
        'Visual inspection for leaks, corrosion, and code compliance',
        'Written service report for your records or property documentation',
        'Extended water heater lifespan — often by 5+ years',
      ],
    },
  },
  {
    slug: 'emergency-water-heater-replacement',
    name: 'Emergency Water Heater Replacement',
    tagline: 'Water heater dead or flooding? Same-day replacement to get your hot water back today.',
    photo: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Emergency Water Heater Replacement in Fresno, CA | Central Valley Appliance Hero\'s',
    metaDescription: 'Water heater leaking or completely dead? Same-day emergency water heater replacement in Fresno, Clovis, Visalia & the Central Valley. Call (661) 724-7085.',
    startingAt: 1399,
    issuesHeading: 'When You Need Emergency Replacement',
    commonIssues: [
      'Tank ruptured or actively leaking',
      'No hot water and unit won\'t restart',
      'Water heater 10+ years old and failing',
      'Rusty tank with visible corrosion',
      'Flooding in garage, closet, or attic',
      'Insurance or property damage documentation needed',
    ],
    problem: {
      heading: 'A Failed Water Heater Doesn\'t Wait for a Convenient Time',
      body: 'A ruptured tank doesn\'t give you a warning window — it gives you a flooded garage and a mess to clean up while you\'re also trying to get your hot water back. Whether it\'s a sudden failure or a unit that\'s been on borrowed time for years, waiting on a standard-schedule replacement means days without hot water you don\'t have to accept.',
      points: [
        'A ruptured tank can release 40–50 gallons of water in minutes',
        'Every hour without hot water is a bigger disruption for a family or tenant',
        'Waiting on a standard-schedule replacement can mean days without service',
        'An old water heater rarely fails quietly — most give warning signs first',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We provide same-day emergency water heater replacement for homeowners, property managers, and businesses across the Central Valley.',
      audience: [
        'Homeowners with an actively leaking or ruptured water heater',
        'Property managers with a tenant emergency that can\'t wait',
        'Anyone whose water heater is 10+ years old and just stopped working',
        'Businesses that can\'t operate without hot water',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We get a right-sized replacement unit installed the same day in most cases — so you\'re not living without hot water any longer than necessary.',
      outcomes: [
        'Same-day emergency replacement in most cases — call before noon',
        'Immediate water shutoff guidance to limit damage while we\'re on the way',
        'Right-sized replacement units stocked on our trucks',
        'Written documentation for insurance or property management records',
        '90-day parts and labor warranty on the new installation',
      ],
    },
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug)
}
