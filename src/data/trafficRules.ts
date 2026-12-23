import { SafetyTopic, TrafficRuleTopic } from '../types';

export const TRAFFIC_RULES: TrafficRuleTopic[] = [
  {
    id: 'rule-road-discipline',
    title: 'Road Discipline & Keep Left',
    category: 'Road Discipline',
    summary: 'Drive on the left side of the road in India and respect every road user’s space.',
    explanation: [
      'India follows Left-Hand Traffic (LHT). Keep your vehicle close to the left side of the carriageway and allow faster traffic to overtake from your right.',
      'Always use turn indicators well before changing lanes, turning, or pulling over, and never rely on hand gestures alone at night.',
      'Driving on the wrong side (against traffic flow) is treated as dangerous driving because it puts oncoming vehicles and pedestrians at severe risk.',
    ],
    examples: [
      'On a two-way undivided road, stay left of the centre line so oncoming vehicles have safe clearance.',
      'Wait patiently in a single queue at traffic jams instead of jumping onto the footpath or opposite lane.',
    ],
    legalRef: 'MV (Driving) Regulations 2017, Reg. 4 & 5',
    penalty: 'General violation: ₹500–₹1,000 (Sec. 177A); Dangerous driving: up to ₹5,000 (Sec. 184)',
  },
  {
    id: 'rule-lane-discipline',
    title: 'Lane Discipline & Markings',
    category: 'Lane Discipline',
    summary: 'Stay within your marked lane and understand broken vs continuous road lines.',
    explanation: [
      'Do not straddle two lanes or weave between cars. Use indicators and check rear-view mirrors plus blind spots before changing lanes.',
      'Broken white lines mean you may change lanes or overtake when safe. A solid continuous white line discourages crossing lanes.',
      'A double solid yellow/white line means strictly NO overtaking or crossing. Heavy/slow vehicles must keep to the leftmost lane on multi-lane highways.',
    ],
    examples: [
      'Keep the rightmost lane on an expressway free for overtaking — move back to the middle/left lane after passing.',
      'Do not cross a solid white line while approaching an intersection or flyover ramp.',
    ],
    legalRef: 'MV (Driving) Regulations 2017, Reg. 6 & 7',
    penalty: '₹500–₹1,000 under Sec. 177A for improper lane change',
  },
  {
    id: 'rule-speed-limits',
    title: 'Speed Limits Depend on Road & Vehicle',
    category: 'Speed Limits',
    summary: 'Maximum legal speed varies by both road type and vehicle class — lower signboards always win.',
    explanation: [
      'MoRTH notification S.O. 1522(E) sets national maximum ceilings: e.g., cars can go up to 120 km/h on expressways, 100 km/h on 4-lane+ divided highways, and 70 km/h in municipal limits.',
      'Motorcycles are capped at 80 km/h on highways/expressways (only if permitted) and 60 km/h inside cities.',
      'Local authorities can post lower speed limits near schools, curves, ghat sections, or construction zones. Always obey the posted signboard.',
    ],
    examples: [
      'Even on a highway where cars can do 100 km/h, a motorcycle’s maximum limit is 80 km/h.',
      'If a municipal road has a "Speed Limit 40" board, you must stay at or below 40 km/h even though the default city ceiling is 70 km/h.',
    ],
    legalRef: 'MV Act 1988, Sec. 112 & 183; MoRTH S.O. 1522(E) (Apr 2018)',
    penalty: '₹1,000–₹2,000 (LMV) | ₹2,000–₹4,000 (Medium/Heavy) under Sec. 183',
  },
  {
    id: 'rule-pedestrian-safety',
    title: 'Pedestrian Safety & Right of Way',
    category: 'Pedestrian Safety',
    summary: 'Pedestrians are the most vulnerable road users — always yield at crossings.',
    explanation: [
      'Stop completely before the white stop line when traffic lights are red so the zebra crossing stays clear.',
      'At uncontrolled zebra crossings, slow down and let pedestrians already stepping onto the crossing pass safely.',
      'Never drive, park, or ride two-wheelers on footpaths or cycle tracks. Pedestrian crossings must remain unobstructed at all times.',
    ],
    examples: [
      'If a car in the adjacent lane slows down at a zebra crossing, slow down too — a pedestrian may be hidden from your view.',
      'Stop at least 5 metres before a pedestrian crossing when parking or halting.',
    ],
    legalRef: 'MV (Driving) Regulations 2017, Reg. 11 & 22',
    penalty: 'Blocking/dangerous failure to yield: ₹500–₹5,000 depending on offence',
  },
  {
    id: 'rule-traffic-signals',
    title: 'Obeying Traffic Signals & Police Gestures',
    category: 'Traffic Signals',
    summary: 'Always obey red/yellow/green lights — and give priority to hand signals from a traffic officer.',
    explanation: [
      'Red means complete stop behind the stop line. Yellow/Amber means clear the intersection if already inside, otherwise stop safely before the line.',
      'Green means proceed with caution after checking the junction is clear. Flashing red acts as a STOP sign; flashing amber warns you to slow down and watch for cross traffic.',
      'When a traffic police officer is manually directing traffic, their hand signal ALWAYS overrides the automatic traffic light.',
    ],
    examples: [
      'Even if the light turns green, wait for vehicles clearing the junction and pedestrians finishing their crossing.',
      'Do not accelerate when the light turns yellow hoping to beat the red light — that causes T-bone collisions.',
    ],
    legalRef: 'MV Act 1988, Sec. 119 & 184; MV (Driving) Regulations 2017, Reg. 24',
    penalty: 'Signal jumping (dangerous driving): up to ₹5,000 (1st) / ₹10,000 (repeat) under Sec. 184',
  },
  {
    id: 'rule-overtaking-parking',
    title: 'Safe Overtaking & Parking Discipline',
    category: 'Overtaking & Parking',
    summary: 'Overtake only from the right with clear visibility; never block crossings or junctions when parking.',
    explanation: [
      'Under Regulation 14, always overtake from the right side, except when the vehicle ahead is turning right or traffic moves in separate marked queues on multi-lane roads.',
      'Never overtake on blind curves, hill crests, inside tunnels, on bridges, or within railway level crossings.',
      'Under Regulation 22, do not stop within 5 metres of a zebra crossing, stop sign, or traffic signal, and do not park within 50 metres of an intersection edge.',
    ],
    examples: [
      'Check mirrors, turn on the right indicator, overtake cleanly, then return to the left lane without cutting in sharply.',
      'Use hazard warning lights if your car breaks down and place a warning triangle at least 50 m behind it on a highway.',
    ],
    legalRef: 'MV (Driving) Regulations 2017, Reg. 14 & 22',
    penalty: '₹500–₹1,000 (Sec. 177A); Hazardous overtaking up to ₹5,000 (Sec. 184)',
  },
];

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    id: 'safety-helmets',
    title: 'Protective Helmet Use (Two-Wheelers)',
    badge: 'Sec. 129 & 194D',
    summary: 'A properly strapped ISI/BIS-certified helmet drastically lowers the risk of fatal head injuries.',
    keyPoints: [
      'Mandatory for every rider and pillion passenger above 4 years of age (Sikh persons wearing a turban are legally exempt).',
      'Always fasten the chin strap — an unstrapped helmet flies off on impact and offers little protection.',
      'Use only BIS/ISI-marked helmets (IS 4151 standard); avoid cheap non-certified novelty shells.',
    ],
    dos: [
      'Choose a full-face helmet for chin and jaw protection.',
      'Replace your helmet after any major impact, even if cracks are not visible.',
      'Keep the visor clean and clear (avoid heavily tinted visors at night).',
    ],
    donts: [
      'Do not hang the helmet on your elbow or handlebar while riding.',
      'Do not practice triple riding (penalised under Sec. 194C).',
      'Do not buy uncertified roadside helmets.',
    ],
    legalRef: 'MV Act 1988, Sec. 129 & Sec. 194D (₹1,000 fine + 3-month DL disqualification)',
  },
  {
    id: 'safety-seatbelts',
    title: 'Seat Belts & Child Restraint Systems',
    badge: 'Sec. 194B',
    summary: 'Seat belts keep occupants secured inside the vehicle cabin and work together with airbags.',
    keyPoints: [
      'Mandatory for both front and rear seat passengers in four-wheelers where belts are fitted.',
      'Airbags are supplemental restraint systems — without a seat belt, an airbag can actually cause severe injury.',
      'Children under 14 should sit in the rear seat using an appropriate child restraint/booster seat.',
    ],
    dos: [
      'Ensure every passenger clicks their seat belt before starting the engine.',
      'Route the shoulder belt across the collarbone and chest — never behind your back.',
      'Check lap belts sit snugly across the hips, not the stomach.',
    ],
    donts: [
      'Never use fake seat-belt alarm silencers/buckles.',
      'Never let small children stand on the front seat or sit on the driver’s lap.',
    ],
    legalRef: 'MV Act 1988, Sec. 194B (₹1,000 fine)',
  },
  {
    id: 'safety-pedestrians',
    title: 'Pedestrian & Cyclist Safety',
    badge: 'Reg. 11',
    summary: 'Walking safely and yielding to pedestrians protects lives at every intersection.',
    keyPoints: [
      'Pedestrians should use footpaths whenever available; where there is none, walk facing oncoming traffic on the right edge.',
      'Always cross at zebra crossings, pedestrian signals, foot overbridges, or subways.',
      'Wear light or reflective clothing when walking along poorly lit roads at night.',
    ],
    dos: [
      'Make eye contact with approaching drivers before stepping onto a crossing.',
      'Drivers must slow down in market areas, school zones, and residential lanes.',
    ],
    donts: [
      'Do not look at your mobile phone or wear noise-cancelling earphones while crossing.',
      'Drivers must never overtake a vehicle that has stopped at a zebra crossing.',
    ],
    legalRef: 'MV (Driving) Regulations 2017, Reg. 11 & 22',
  },
  {
    id: 'safety-defensive',
    title: 'Safe & Defensive Driving',
    badge: 'Sec. 184 & Reg. 5',
    summary: 'Anticipating other road users’ mistakes keeps you safe even when someone else breaks a rule.',
    keyPoints: [
      'Follow the 2-second rule in dry weather (pick a fixed landmark; pass it at least 2 seconds after the car ahead). Double it to 4 seconds in rain or fog.',
      'Keep your eyes moving: scan far ahead, check mirrors every 5–8 seconds, and watch for blind spots.',
      'Never drive while fatigued, angry, or under the influence of alcohol (above 30 mg/100 ml BAC) or drugs.',
    ],
    dos: [
      'Use low beam in city traffic and when approaching oncoming vehicles at night.',
      'Pull over safely if you need to answer an urgent call or check navigation.',
      'Take a 15-minute rest break every 2 hours on highway trips.',
    ],
    donts: [
      'Do not tail-gate or honk aggressively at learners or pedestrians.',
      'Never text, watch videos, or hold a phone while driving.',
    ],
    legalRef: 'MV Act 1988, Sec. 184 (Dangerous driving) & Sec. 185 (Drunk driving)',
  },
  {
    id: 'safety-responsible',
    title: 'Responsible Road Behaviour & Emergency Yielding',
    badge: 'Sec. 194E',
    summary: 'Share the road with empathy — every second cleared for an ambulance can save a life.',
    keyPoints: [
      'Under Section 194E, failing to give free passage to an ambulance, fire engine, or emergency vehicle with sirens/flashers attracts a ₹10,000 penalty.',
      'Maintain at least 50 metres distance behind an operating emergency vehicle — never tail it to beat traffic.',
      'Be courteous toward new drivers (vehicles displaying a red "L" plate) and differently-abled road users.',
    ],
    dos: [
      'Smoothly pull left to create a clear lane as soon as you hear a siren.',
      'Follow temporary roadwork diversions and police officer instructions calmly.',
    ],
    donts: [
      'Never race on public roads or perform stunts (Sec. 183 / 184).',
      'Never drive away after causing minor damage without stopping to help.',
    ],
    legalRef: 'MV Act 1988, Sec. 194E (₹10,000 fine for blocking emergency vehicles)',
  },
];

export interface SpeedLimitRow {
  vehicleClass: string;
  key: string;
  expressway: string;
  fourLaneNH: string;
  municipal: string;
  other: string;
  note: string;
}

export const SPEED_LIMIT_MATRIX: SpeedLimitRow[] = [
  {
    vehicleClass: 'Cars & Light Motor Vehicles (M1: up to 8 seats + driver)',
    key: 'car',
    expressway: '120 km/h',
    fourLaneNH: '100 km/h',
    municipal: '70 km/h',
    other: '70 km/h',
    note: 'Includes private cars and car taxis.',
  },
  {
    vehicleClass: 'Motorcycles (Two-Wheelers)',
    key: 'motorcycle',
    expressway: '80 km/h*',
    fourLaneNH: '80 km/h',
    municipal: '60 km/h',
    other: '60 km/h',
    note: '*Only where two-wheelers are legally permitted on that expressway.',
  },
  {
    vehicleClass: 'Buses & Heavy Passenger Vehicles (M2/M3: 9+ seats)',
    key: 'bus',
    expressway: '100 km/h',
    fourLaneNH: '90 km/h',
    municipal: '60 km/h',
    other: '60 km/h',
    note: 'Applies to stage carriages and tourist buses.',
  },
  {
    vehicleClass: 'Goods Vehicles (All N Category Trucks/Carriers)',
    key: 'goods',
    expressway: '80 km/h',
    fourLaneNH: '80 km/h',
    municipal: '60 km/h',
    other: '60 km/h',
    note: 'Commercial goods carriers must keep to left/slow lanes.',
  },
  {
    vehicleClass: 'Quadricycles',
    key: 'quadricycle',
    expressway: 'Not permitted',
    fourLaneNH: '60 km/h',
    municipal: '50 km/h',
    other: '50 km/h',
    note: 'Not specified for access-controlled expressways.',
  },
  {
    vehicleClass: 'Three-Wheeled Vehicles (Auto / e-Rickshaw)',
    key: 'threewheeler',
    expressway: 'Not permitted',
    fourLaneNH: '50 km/h',
    municipal: '50 km/h',
    other: '50 km/h',
    note: 'Restricted from entering access-controlled expressways.',
  },
];

