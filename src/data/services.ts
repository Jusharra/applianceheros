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
  signatureService?: boolean
  pricingTiers?: PricingTier[]
  trialOffer?: string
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
    slug: 'refrigerator-repair',
    name: 'Refrigerator Repair',
    tagline: 'Stop the spoilage. Get your fridge running right — today.',
    photo: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Refrigerator Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Expert refrigerator repair in Fresno, Clovis, Visalia & the Central Valley. Same-day service, upfront pricing, 90-day warranty. Call (661) 724-7085.',
    startingAt: 145,
    commonIssues: ['Not cooling or too warm', 'Leaking water on floor', 'Noisy or loud compressor', 'Ice maker not working', 'Freezer working but fridge warm', 'Door seal broken'],
    problem: {
      heading: 'A Broken Refrigerator Means Spoiled Food and Expensive Losses',
      body: 'When your refrigerator stops working, every hour counts. Food spoils, groceries are wasted, and the stress of a broken appliance disrupts your entire household. In the Central Valley heat, a fridge that isn\'t cooling properly can cost you hundreds in lost groceries — and the problem rarely fixes itself.',
      points: [
        'Food spoils within hours in Central Valley summer heat',
        'Refrigerator issues often signal a bigger problem that worsens over time',
        'DIY repairs can void your warranty or cause refrigerant leaks',
        'Renting a temporary cooler and replacing groceries adds up fast',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'Our refrigerator repair service is built for Central Valley homeowners and families who depend on a working fridge every single day.',
      audience: [
        'Homeowners in Fresno, Clovis, Visalia, and surrounding cities',
        'Families who can\'t afford days without a working refrigerator',
        'Anyone tired of being quoted high replacement costs when repair is the smarter option',
        'Renters whose landlords need a fast, documented repair',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We get your refrigerator back to peak performance — quickly and affordably — so you can stop worrying and get back to your life.',
      outcomes: [
        'Same-day or next-day diagnosis and repair in most cases',
        'Transparent, upfront pricing before any work begins',
        '90-day parts and labor warranty on every repair',
        'Licensed and insured technicians who treat your home with respect',
        'Repairs on all major brands: Samsung, LG, GE, Whirlpool, Frigidaire & more',
      ],
    },
  },
  {
    slug: 'washer-repair',
    name: 'Washer Repair',
    tagline: 'Get your laundry moving again — same-day washer repair.',
    photo: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Washer Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Fast washer repair in Fresno, Clovis, Visalia & the Central Valley. We fix all makes and models. Upfront pricing, 90-day warranty. Call (661) 724-7085.',
    startingAt: 125,
    commonIssues: ['Not spinning or agitating', 'Leaking water', 'Won\'t drain', 'Error codes flashing', 'Washer shaking violently', 'Won\'t start or turn on'],
    problem: {
      heading: 'A Broken Washer Turns Into a Laundromat Bill — Fast',
      body: 'A washing machine that won\'t spin, drain, or start brings your laundry routine to a halt. For families in the Central Valley, a broken washer means piling dirty clothes, expensive laundromat trips, and the headache of hauling laundry in and out. What starts as a minor issue — an error code or a slow drain — can quickly become a flooded laundry room or a burned-out motor.',
      points: [
        'Laundromat costs add up to $20–$40 per visit for a family',
        'Ignoring error codes or drainage issues leads to water damage',
        'A washer that shakes violently can damage your floors and plumbing',
        'Front-load and top-load washers have different failure points that require expert diagnosis',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair washers for busy households across Fresno, Clovis, Visalia, and the Central Valley who need fast, reliable service.',
      audience: [
        'Families with kids who can\'t go days without doing laundry',
        'Homeowners dealing with a washer that leaks or won\'t drain',
        'Anyone who got a repair quote from someone else and wants a second opinion',
        'Landlords and property managers needing fast tenant appliance fixes',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We diagnose your washer accurately the first time and fix it right — so you\'re back to clean clothes without the hassle.',
      outcomes: [
        'Same-day or next-day washer repair service',
        'Diagnosis of front-load, top-load, and high-efficiency models',
        'Upfront pricing — no hidden fees or surprise charges',
        '90-day parts and labor warranty',
        'We service Samsung, LG, Whirlpool, Maytag, GE, Bosch & more',
      ],
    },
  },
  {
    slug: 'dryer-repair',
    name: 'Dryer Repair',
    tagline: 'Clothes still wet? We\'ll get your dryer heating again.',
    photo: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Dryer Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Expert dryer repair in Fresno, Clovis, Visalia & the Central Valley. Gas and electric dryers. Same-day service, 90-day warranty. Call (661) 724-7085.',
    startingAt: 115,
    commonIssues: ['Not heating at all', 'Takes multiple cycles to dry', 'Not tumbling', 'Makes loud squeaking or banging noises', 'Shuts off mid-cycle', 'Runs but clothes stay damp'],
    problem: {
      heading: 'A Dryer That Won\'t Heat Costs You Time and Energy',
      body: 'Running your dryer two or three times per load wastes electricity and wears out the machine faster. When your dryer stops heating or tumbling, it\'s not just inconvenient — it\'s a sign that something needs immediate attention. A dryer that runs but doesn\'t dry is burning electricity for nothing, and a squealing or banging dryer can fail completely without warning.',
      points: [
        'Running multiple cycles per load drives up your electricity bill significantly',
        'A dryer that overheats is a fire hazard — lint buildup makes it worse',
        'Gas dryer issues can involve dangerous components that require licensed repair',
        'Ignoring strange noises often leads to a complete drum or motor failure',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We fix dryers for Central Valley homeowners who need efficient, reliable laundry solutions.',
      audience: [
        'Homeowners with gas or electric dryers that stopped heating',
        'Families running multiple loads per day who can\'t afford downtime',
        'Anyone dealing with a noisy, shaking, or constantly shutting-off dryer',
        'Property owners needing fast appliance repair for tenants',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll get your dryer heating properly and running quietly — saving you energy and eliminating the fire risk of a failing unit.',
      outcomes: [
        'Fast diagnosis of gas and electric dryer problems',
        'Heating element, thermostat, belt, and motor repairs',
        'Lint trap and vent inspection included with every dryer repair',
        'Upfront pricing with no surprises',
        '90-day parts and labor warranty on all repairs',
      ],
    },
  },
  {
    slug: 'dishwasher-repair',
    name: 'Dishwasher Repair',
    tagline: 'Stop hand-washing everything. Let us fix your dishwasher fast.',
    photo: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Dishwasher Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Dishwasher not draining, leaking, or cleaning? Expert repair in Fresno, Clovis & the Central Valley. Same-day service. Call (661) 724-7085.',
    startingAt: 120,
    commonIssues: ['Dishes coming out dirty', 'Won\'t drain after cycle', 'Leaking onto floor', 'Won\'t start or latch', 'Standing water in tub', 'Loud grinding or humming noise'],
    problem: {
      heading: 'A Broken Dishwasher Means Hours of Hand-Washing — Every Day',
      body: 'When your dishwasher stops cleaning, draining, or starting altogether, you\'re suddenly stuck scrubbing every pot and pan by hand. Beyond the inconvenience, a dishwasher that leaks or won\'t drain can quietly damage your floors and cabinets. Left unrepaired, what starts as a simple pump issue can turn into a water damage claim.',
      points: [
        'Hand-washing dishes for a family adds 30–60 minutes to your day',
        'A dishwasher leak under the floor can rot subfloors and cabinets over weeks',
        'Standing water breeds bacteria and can cause odors throughout your kitchen',
        'Most dishwasher issues are repairable for far less than the cost of replacement',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair dishwashers for busy households and property owners across Fresno, Clovis, Visalia, and the Central Valley.',
      audience: [
        'Families cooking at home who rely on their dishwasher daily',
        'Homeowners dealing with a leaking dishwasher threatening their kitchen floors',
        'Anyone whose dishwasher leaves dishes dirty no matter the setting',
        'Landlords needing fast dishwasher repairs between tenants',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll get your dishwasher cleaning, draining, and running quietly again — protecting your kitchen and your time.',
      outcomes: [
        'Same-day or next-day dishwasher diagnosis and repair',
        'Pump, drain, spray arm, door latch, and control board repairs',
        'We check for hidden leaks and water damage risk as part of the service',
        'Upfront pricing — know exactly what you\'ll pay before we start',
        '90-day parts and labor warranty on every repair',
      ],
    },
  },
  {
    slug: 'oven-range-repair',
    name: 'Oven & Range Repair',
    tagline: 'Back to cooking. Expert oven and range repair in the Central Valley.',
    photo: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Oven & Range Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Gas and electric oven repair in Fresno, Clovis & the Central Valley. Burner, igniter, and temperature problems fixed fast. Call (661) 724-7085.',
    startingAt: 135,
    commonIssues: ['Oven not heating to temperature', 'Gas burner won\'t ignite', 'Uneven cooking or hot spots', 'Oven door not sealing', 'Self-clean cycle not working', 'Control board errors'],
    problem: {
      heading: 'An Oven That Won\'t Heat Puts Your Whole Kitchen Out of Commission',
      body: 'Whether it\'s a gas burner that clicks but won\'t light or an electric oven that won\'t reach the right temperature, a broken oven and range disrupts every meal. Cooking becomes a series of workarounds — stovetop only, takeout every night, or skipping meals altogether. For families in the Central Valley who cook daily, this isn\'t sustainable.',
      points: [
        'Takeout and fast food costs add up quickly for a family without a working oven',
        'Gas igniter or valve issues can be safety hazards if left unaddressed',
        'Inaccurate oven temperatures lead to undercooked food — a health concern',
        'A broken oven door seal wastes energy and can damage nearby cabinetry',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair gas and electric ovens and ranges for households across Fresno, Clovis, Visalia, and the entire Central Valley.',
      audience: [
        'Home cooks and families who depend on their oven for daily meals',
        'Anyone dealing with a gas burner that won\'t ignite or lights unevenly',
        'Homeowners with electric ranges showing temperature errors or failing elements',
        'Property owners who need a safe, code-compliant oven repair fast',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll get your oven and range back to reliable, even cooking — safely and affordably.',
      outcomes: [
        'Gas and electric oven and range repair by licensed technicians',
        'Igniter, bake element, broil element, and thermostat replacement',
        'Control board diagnosis and repair',
        'Safety inspection for gas connections included with every gas appliance repair',
        '90-day parts and labor warranty',
      ],
    },
  },
  {
    slug: 'stove-cooktop-repair',
    name: 'Stove & Cooktop Repair',
    tagline: 'Burner won\'t light? Cooktop not heating? We fix it fast.',
    photo: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Stove & Cooktop Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Gas and electric stove and cooktop repair in Fresno, Clovis & the Central Valley. Fast, affordable, and warranted. Call (661) 724-7085.',
    startingAt: 125,
    commonIssues: ['Gas burner won\'t ignite', 'Electric burner not heating', 'Continuous clicking after lighting', 'Uneven flame or heat', 'Cracked glass cooktop', 'Control knobs broken'],
    problem: {
      heading: 'A Broken Cooktop Makes Every Meal a Challenge',
      body: 'Whether you\'re dealing with a gas burner that clicks endlessly, an electric coil that won\'t heat, or a glass cooktop with a cracked surface, a broken stovetop makes cooking nearly impossible. Families in the Central Valley cook multiple times per day — when your cooktop fails, it affects breakfast, lunch, dinner, and everything in between.',
      points: [
        'A gas burner that won\'t light can indicate a failing igniter or a clogged burner port',
        'Continuous clicking after a gas burner lights wastes igniter life and becomes irritating fast',
        'A cracked glass cooktop is a safety hazard and can worsen with each use',
        'An induction or electric element that only heats on one side ruins pots and pans over time',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair gas, electric, and glass cooktops for homeowners throughout the Central Valley.',
      audience: [
        'Anyone with a gas stove where one or more burners won\'t ignite',
        'Homeowners with electric or induction cooktops that heat unevenly or not at all',
        'Families tired of working around a broken burner with extension cords or single-burner hotplates',
        'Property managers needing fast, safe stove repairs for rental units',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll restore your cooktop to full, safe operation — every burner working as it should.',
      outcomes: [
        'Diagnosis and repair of gas, electric, and glass-top cooktops',
        'Igniter, burner cap, surface element, and spark switch replacement',
        'Gas line and valve safety check with every gas repair',
        'Upfront flat-rate pricing — know the cost before we start',
        '90-day parts and labor warranty on all repairs',
      ],
    },
  },
  {
    slug: 'microwave-repair',
    name: 'Microwave Repair',
    tagline: 'Microwave not heating? We diagnose and fix it right.',
    photo: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Microwave Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Microwave not heating, sparking, or turning? Expert repair in Fresno, Clovis & the Central Valley. Safe, affordable, warranted. Call (661) 724-7085.',
    startingAt: 95,
    commonIssues: ['Not heating food', 'Sparking or arcing inside', 'Turntable not spinning', 'Door won\'t latch or open', 'Display not working', 'Runs but no heat'],
    problem: {
      heading: 'A Broken Microwave Disrupts Your Entire Daily Routine',
      body: 'Microwaves handle reheating, defrosting, quick cooking, and more — and most households use them multiple times per day. When yours stops heating, sparks, or won\'t start, it\'s tempting to just buy a new one. But most microwave issues — from a failed magnetron to a broken door switch — are repairable for a fraction of replacement cost. And a microwave that sparks or arcs is a fire risk that shouldn\'t be ignored.',
      points: [
        'Sparking inside a microwave can ignite a fire — don\'t continue using it',
        'A microwave that runs but doesn\'t heat has a failing magnetron or diode',
        'Door switch failures prevent the microwave from starting as a safety feature',
        'Over-the-range microwaves cost $300–$700+ to replace — repair is almost always cheaper',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair countertop, over-the-range, and built-in microwaves for homeowners across Fresno, Clovis, Visalia, and the Central Valley.',
      audience: [
        'Homeowners with a microwave that heats unevenly or not at all',
        'Anyone dealing with sparking, arcing, or burning smells from their microwave',
        'Families with an expensive built-in or over-the-range microwave they don\'t want to replace',
        'Renters who need a documented repair request for their landlord',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll safely diagnose your microwave and get it heating properly again — no guesswork, no unnecessary replacements.',
      outcomes: [
        'Safe repair of countertop, OTR, and built-in microwaves',
        'Magnetron, diode, door switch, turntable motor, and control board repair',
        'Safety inspection to ensure no fire risk before returning the unit to you',
        'Honest assessment — we\'ll tell you when replacement makes more financial sense',
        '90-day parts and labor warranty on all repairs',
      ],
    },
  },
  {
    slug: 'freezer-repair',
    name: 'Freezer Repair',
    tagline: 'Don\'t lose your frozen food. Get your freezer fixed today.',
    photo: 'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Freezer Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Chest and upright freezer repair in Fresno, Clovis & the Central Valley. Stop losing frozen food — same-day service available. Call (661) 724-7085.',
    startingAt: 140,
    commonIssues: ['Not freezing or too warm', 'Excessive frost buildup', 'Compressor running constantly', 'Freezer leaking water', 'Ice everywhere inside', 'Not starting'],
    problem: {
      heading: 'A Broken Freezer Means Hundreds of Dollars in Lost Food',
      body: 'A chest or upright freezer full of meat, frozen vegetables, and meal preps represents a serious grocery investment. When it stops freezing — or when ice builds up so thick you can\'t close the lid — you\'re racing against the clock. In the Central Valley heat, a freezer that loses temperature can spoil a full load of food within hours.',
      points: [
        'A full chest freezer can hold $300–$800 worth of food — losing it is devastating',
        'Frost buildup that blocks the lid is a sign of a failing defrost system',
        'A compressor that runs constantly is working too hard and will fail without repair',
        'Freezer leaks can silently damage floors and surrounding cabinetry',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair chest and upright freezers for Central Valley families and anyone who bulk-stores food for their household.',
      audience: [
        'Homeowners with a chest or upright freezer that\'s losing temperature',
        'Families who bulk-buy meat or produce and store it in a standalone freezer',
        'Anyone dealing with frost buildup so bad they can\'t close or open their freezer',
        'Hunters, farmers, and rural Central Valley residents who depend on freezer storage',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll restore your freezer to proper freezing temperature so you can protect your food investment.',
      outcomes: [
        'Same-day or next-day freezer repair service',
        'Thermostat, defrost heater, evaporator fan, and compressor diagnosis',
        'We diagnose both chest freezers and upright models',
        'Upfront pricing — know the cost before work begins',
        '90-day parts and labor warranty on every repair',
      ],
    },
  },
  {
    slug: 'ice-maker-repair',
    name: 'Ice Maker Repair',
    tagline: 'No ice? Slow ice? We\'ll get your ice maker producing again.',
    photo: 'https://images.unsplash.com/photo-1560472355-109703aa3ed4?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Ice Maker Repair in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Built-in and standalone ice maker repair in Fresno, Clovis & the Central Valley. Fast diagnosis, upfront pricing, 90-day warranty. Call (661) 724-7085.',
    startingAt: 130,
    commonIssues: ['No ice production at all', 'Slow or small ice cubes', 'Ice maker leaking', 'Won\'t dispense ice', 'Ice tastes bad or cloudy', 'Ice maker making noise'],
    problem: {
      heading: 'A Broken Ice Maker Is More Than an Inconvenience — Especially in Central Valley Heat',
      body: 'When temperatures in Fresno and the Central Valley regularly hit 100°F+, a working ice maker isn\'t a luxury — it\'s essential. An ice maker that suddenly stops producing, makes hollow cubes, or leaks all over your freezer floor is a problem that affects your daily comfort and can quietly damage your refrigerator or countertop unit.',
      points: [
        'Buying bags of ice every day adds up to $15–$30 per week for most households',
        'Ice maker leaks inside the freezer can freeze over the drain and cause bigger problems',
        'Slow or small cube production often signals a water inlet valve or filter issue',
        'Bad-tasting ice is usually a filter or bacterial buildup problem that only gets worse',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We repair built-in refrigerator ice makers and standalone countertop ice makers for Central Valley homeowners.',
      audience: [
        'Homeowners with a refrigerator ice maker that stopped producing or dispensing',
        'Anyone in the Central Valley who relies on ice daily during hot months',
        'Families with a standalone or undercounter ice maker that\'s leaking or making noise',
        'Hosts and entertainers who need their ice maker working reliably',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll get your ice maker producing clean, properly-sized ice cubes reliably again.',
      outcomes: [
        'Diagnosis of built-in refrigerator and standalone ice makers',
        'Water inlet valve, ice mold thermostat, and dispenser motor repair',
        'Filter inspection and replacement recommendation',
        'Upfront pricing before any work begins',
        '90-day parts and labor warranty on all ice maker repairs',
      ],
    },
  },
  {
    slug: 'appliance-installation',
    name: 'Appliance Installation',
    tagline: 'New appliance? We\'ll install it safely and correctly — the first time.',
    photo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=80',
    metaTitle: 'Appliance Installation in Fresno & Central Valley | Central Valley Appliance Hero\'s',
    metaDescription: 'Professional appliance installation in Fresno, Clovis & the Central Valley. Refrigerators, washers, dryers, dishwashers & more. Licensed & insured. Call (661) 724-7085.',
    startingAt: 95,
    commonIssues: ['New appliance delivery with no installation', 'Old appliance removal needed', 'Gas line hookup required', 'Water line connection for fridge or dishwasher', 'Stacking washer and dryer', 'Code-compliant installation required'],
    problem: {
      heading: 'Improper Appliance Installation Causes Leaks, Damage, and Voided Warranties',
      body: 'Many appliance retailers will drop off your new refrigerator, washer, or dishwasher — but leave installation up to you. DIY appliance installation is one of the most common causes of water leaks, gas hazards, and appliance failures. One improperly connected water line or gas fitting can cause thousands of dollars in water or fire damage — and void your new appliance warranty.',
      points: [
        'A loose dishwasher water line connection can leak for weeks before you notice the damage',
        'Incorrect gas line hookups for ranges and dryers are a serious fire and explosion risk',
        'An unbalanced washer or dryer will vibrate across your laundry room and fail prematurely',
        'Stacking a washer and dryer without proper brackets is a falling hazard',
      ],
    },
    whoItsFor: {
      heading: 'Who We Help',
      body: 'We handle appliance installation for homeowners, renters, and property managers across the Central Valley.',
      audience: [
        'Homeowners who just bought a new refrigerator, washer, dryer, or dishwasher',
        'Anyone who had appliances delivered but needs professional hookup',
        'Property managers installing appliances in multiple rental units',
        'Homeowners upgrading from electric to gas appliances (or vice versa) who need code-compliant hookup',
      ],
    },
    results: {
      heading: 'What You Get When You Call Us',
      body: 'We\'ll install your new appliance correctly, safely, and in compliance with local codes — so your warranty stays intact and your home stays protected.',
      outcomes: [
        'Installation of refrigerators, washers, dryers, dishwashers, ovens & more',
        'Old appliance removal and haul-away available',
        'Gas line connection by licensed technicians',
        'Water line hookup for refrigerators, dishwashers, and washing machines',
        'Leveling, testing, and full operational check before we leave',
        'Documentation available for warranty and insurance purposes',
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
    signatureService: true,
    trialOffer: 'Not sure if our maintenance program is right for your properties? Let us service 1 to 5 units at no obligation — see the results firsthand before committing to a full program.',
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
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug)
}
