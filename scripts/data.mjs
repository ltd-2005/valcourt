// All content for Domaine Valcourt. Fictional estate, English copy, French names.
// Every page of the site is generated from this file by scripts/generate.mjs.

export const site = {
  name: 'Domaine Valcourt',
  short: 'Valcourt',
  address: '14 rue des Tilleuls-Hauts',
  city: '75016 Paris',
  phone: '+33 1 84 60 14 14',
  email: 'visites@domaine-valcourt.fr',
  delivery: '2028',
};

export const nav = [
  { href: 'residences/', label: 'Résidences', img: 'nav-residences', shot: 'Sunlit salon with tall French windows' },
  { href: 'batiments/', label: 'Bâtiments', img: 'nav-batiments', shot: 'Le Grand Valcourt façade from the yard' },
  { href: 'jardins/', label: 'Jardins', img: 'nav-jardins', shot: 'Lime-tree alley in La Grande Cour' },
  { href: 'espaces/', label: 'Espaces', img: 'nav-espaces', shot: 'Library with oak shelves and a fire' },
  { href: 'services/', label: 'Services', img: 'nav-services', shot: 'Concierge desk in the stone entrance hall' },
  { href: 'histoires/', label: 'Histoires', img: 'nav-histoires', shot: 'Open notebook on a garden bench' },
  { href: 'personnes/', label: 'Personnes', img: 'nav-personnes', shot: 'Gardener pruning roses at dawn' },
  { href: 'quartier/', label: 'Quartier', img: 'nav-quartier', shot: 'Café terrace on a quiet Paris street' },
];

export const facts = [
  { k: 'Arrondissement', v: 'Paris 16e' },
  { k: 'Residences', v: '212' },
  { k: 'Gardens', v: '1.2 ha' },
  { k: 'Delivery', v: '2028' },
];

// ---------------------------------------------------------------- residences
export const residences = [
  {
    slug: 'pied-a-terre', name: 'Le Pied-à-terre', kind: 'One bedroom', surface: '48 to 62 m²', rooms: '2 rooms',
    floors: '1st to 5th floor', building: 'pavillon-est', outdoor: 'French balcony', count: 46, beds: 1,
    lead: 'A compact home [[with the bones of a grand one]]: 3.1 metre ceilings, oak parquet in point de Hongrie and a balcony over the lime trees.',
    body: [
      'Le Pied-à-terre is planned for those who live lightly but expect a great deal. The salon and bedroom both face the garden, and the kitchen folds into a joinery wall so the main room reads as one calm space.',
      'Each one sits in Pavillon Est or Pavillon Ouest, a short walk under the arcades from the concierge, the library and the winter garden.',
    ],
    features: ['Herringbone oak parquet', 'Marble fireplace in the salon', 'Integrated oak kitchen', 'Walk-in shower in Carrara stone', 'Cellar box included'],
    shots: ['Salon with balcony doors open to the trees', 'Oak kitchen wall closed, salon at dusk', 'Bedroom with linen curtains', 'Carrara stone bathroom detail', 'Balcony railing and lime canopy'],
  },
  {
    slug: 'appartement', name: "L'Appartement", kind: 'Two to three bedrooms', surface: '84 to 128 m²', rooms: '3 to 4 rooms',
    floors: '1st to 6th floor', building: 'grand-valcourt', outdoor: 'Balcony or loggia', count: 74, beds: 3,
    lead: 'The everyday Parisian apartment, [[done the way it was meant to be]]: enfilade rooms, double exposure and light from morning to evening.',
    body: [
      "L'Appartement runs from the street side to the yard side, so every home has two exposures and air that moves through it. The reception rooms line up in enfilade, with double doors that stand open most of the year.",
      'Bedrooms sit away from the salon behind a gallery hall, each with its own bathroom or shower room.',
    ],
    features: ['Double exposure, yard and street', 'Enfilade reception rooms', 'Gallery hall with storage', 'Second bathroom on every plan', 'Two cellar boxes'],
    shots: ['Enfilade salon with doors open', 'Dining room with yard view', 'Gallery hall with built-in storage', 'Main bedroom at morning light', 'Loggia with planters'],
  },
  {
    slug: 'appartement-haussmann', name: "L'Appartement Haussmann", kind: 'Four bedrooms', surface: '165 to 240 m²', rooms: '5 to 6 rooms',
    floors: '2nd floor, the étage noble', building: 'grand-valcourt', outdoor: 'Full-length stone balcony', count: 12, beds: 4,
    lead: '[[The étage noble]] of Le Grand Valcourt: {{3.6 metre ceilings}}, a balcony the length of the façade and the best view of the fountain.',
    body: [
      'There are twelve of these homes and no two are alike. Each one takes a full bay of the second floor, behind the long wrought-iron balcony that defines the façade.',
      'Mouldings, ceiling roses and fireplaces are carved for each room. A separate service entrance leads to the kitchen and a private office.',
    ],
    features: ['3.6 m ceilings and carved mouldings', 'Balcony the length of the façade', 'Three marble fireplaces', 'Private study and dressing rooms', 'Service entrance and pantry'],
    shots: ['Grand salon with three tall windows', 'Long stone balcony over the yard', 'Carved ceiling rose and chandelier', 'Study lined with oak shelving', 'Dressing room in walnut'],
  },
  {
    slug: 'duplex-sous-les-toits', name: 'Le Duplex sous les Toits', kind: 'Three bedrooms on two levels', surface: '130 to 175 m²', rooms: '4 to 5 rooms',
    floors: '6th and 7th floors', building: 'grand-valcourt', outdoor: 'Roof terrace', count: 18, beds: 3,
    lead: '[[Two floors tucked under the zinc mansard]], with oculus windows, exposed oak trusses and a private terrace among the chimneys.',
    body: [
      'Le Duplex sous les Toits takes the mansard storey and the attic above it. Downstairs is for living; upstairs the bedrooms sit under the oak frame, lit by roof windows and round oculi.',
      'A stair in steel and oak climbs to a planted terrace with views across the rooftops to the Eiffel Tower.',
    ],
    features: ['Exposed oak roof trusses', 'Oculus windows in the mansard', 'Private planted roof terrace', 'Steel and oak stair', 'Views over the Paris rooftops'],
    shots: ['Double-height living room under the trusses', 'Oculus window with city view', 'Planted terrace among chimneys', 'Steel and oak stair', 'Attic bedroom at dusk'],
  },
  {
    slug: 'atelier', name: "L'Atelier", kind: 'Studio duplex with garden', surface: '92 to 140 m²', rooms: '3 to 4 rooms',
    floors: 'Ground and first floor', building: 'ateliers', outdoor: 'Private garden', count: 22, beds: 2,
    lead: '[[Converted carriage houses]] with north light, {{five metre ceilings}} and a gate that opens straight onto the kitchen garden.',
    body: [
      "L'Atelier is the home for people who make things. The old carriage houses keep their great glazed doors and their north-facing roof lights, and the main room rises a full five metres.",
      'A mezzanine holds the bedrooms. Outside, each atelier has a walled garden of its own beside Le Potager.',
    ],
    features: ['5 m main room with north light', 'Original carriage doors, reglazed', 'Mezzanine bedrooms', 'Walled private garden', 'Direct access to Le Potager'],
    shots: ['Main room with north roof lights', 'Carriage doors opening to the garden', 'Mezzanine seen from below', 'Walled garden with fig tree', 'Work table under the skylight'],
  },
  {
    slug: 'penthouse-jardin', name: 'Le Penthouse Jardin', kind: 'Four to five bedrooms', surface: '260 to 320 m²', rooms: '6 to 7 rooms',
    floors: '7th floor and roof', building: 'grand-valcourt', outdoor: 'Roof garden of 180 m²', count: 4, beds: 5,
    lead: '[[Four homes at the top]] of Le Grand Valcourt, each with {{a roof garden}} planted by our head gardener and a glass pavilion for summer dining.',
    body: [
      'Le Penthouse Jardin crowns the estate. The living floor opens onto a roof garden of birches, grasses and lavender, with a glass pavilion that can be heated in winter.',
      'A private lift arrives inside the home. From the garden the whole yard, the fountain and the lime alleys lie below like a plan.',
    ],
    features: ['180 m² planted roof garden', 'Glass dining pavilion', 'Private lift', 'Five en-suite bedrooms', 'Garden care by the estate gardeners'],
    shots: ['Roof garden with birches at golden hour', 'Glass pavilion set for dinner', 'Living floor with panoramic windows', 'View down to the fountain', 'Lavender and grasses on the roof'],
  },
];

// ---------------------------------------------------------------- buildings
export const buildings = [
  {
    slug: 'grand-valcourt', name: 'Le Grand Valcourt', role: 'The centrepiece', floors: 7, homes: 64, year: '1872, restored 2028',
    lead: 'Seven storeys of dressed limestone at the head of the yard, crowned by a slate and zinc mansard. {{Every view of the estate leads to it.}}',
    body: [
      'Le Grand Valcourt was built in 1872 as a single family hôtel particulier and later divided into apartments. The restoration returns its façade to the original drawings: carved keystones, full-length balconies on the second and fifth floors, and a mansard dressed in blue slate.',
      'Inside, a stone stair climbs around an oval light well. The ground floor holds the entrance hall, the concierge and the salon des résidents.',
    ],
    features: ['Dressed Lutetian limestone', 'Oval stair with original ironwork', 'Slate and zinc mansard', 'Two full-length balconies', 'Salon des résidents on the ground floor'],
    shots: ['Full façade from the fountain at morning', 'Oval stair seen from below', 'Carved keystone over the entrance', 'Mansard roofline against clouds', 'Entrance hall in stone and oak'],
  },
  {
    slug: 'pavillon-est', name: 'Pavillon Est', role: 'East wing', floors: 5, homes: 38, year: 'New, 2028',
    lead: 'A calmer wing along the east side of the yard, with planted balconies and {{morning sun on every façade}}.',
    body: [
      'Pavillon Est is new, built in the same limestone and to the same cornice line as Le Grand Valcourt. Its façade is quieter, with deep balconies planted by the estate gardeners.',
      'The ground floor opens under an arcade to La Grande Cour, with the fitness rooms and the pool below.',
    ],
    features: ['Same limestone and cornice line', 'Deep planted balconies', 'Arcade onto the yard', 'Pool and fitness rooms below', 'Morning sun on every home'],
    shots: ['East wing façade with planted balconies', 'Arcade with lanterns at dusk', 'Balcony planters in spring', 'Corner where the wing meets the main house', 'Stair hall with skylight'],
  },
  {
    slug: 'pavillon-ouest', name: 'Pavillon Ouest', role: 'West wing', floors: 5, homes: 38, year: 'New, 2028',
    lead: "The east wing's twin, catching {{the long western light}} over the yard each evening.",
    body: [
      'Pavillon Ouest mirrors its twin across the yard. Its homes face the sunset and the long shadows of the lime trees, and its ground floor holds the library and the children’s rooms.',
      'At the north end, a passage leads through to L’Orangerie and the winter garden.',
    ],
    features: ['Evening light over the yard', 'Library and children’s rooms', 'Passage to L’Orangerie', 'Planted balconies', 'Bicycle hall with workshop'],
    shots: ['West wing in evening light', 'Library windows glowing at dusk', 'Passage through to L’Orangerie', 'Children’s room opening onto lawn', 'Bicycle hall with oak racks'],
  },
  {
    slug: 'orangerie', name: "L'Orangerie", role: 'Winter garden pavilion', floors: 1, homes: 0, year: '1880, restored 2028',
    lead: '{{A glass and stone pavilion of 1880}} that now holds the winter garden, the residents’ café and the estate’s events.',
    body: [
      "L'Orangerie once sheltered the hôtel’s citrus trees through Paris winters. Its tall arched windows have been rebuilt in slim steel, and its floor laid in old terracotta.",
      'Today it is a winter garden with a café at one end, open to residents from breakfast to late evening.',
    ],
    features: ['Arched steel windows', 'Old terracotta floor', 'Residents’ café', 'Citrus and palm collection', 'Hosts concerts and dinners'],
    shots: ['Orangerie windows from the garden', 'Citrus trees in planters inside', 'Café tables on terracotta', 'Evening concert set-up', 'Steel window detail with rain'],
  },
  {
    slug: 'ateliers', name: 'Les Ateliers', role: 'Converted carriage houses', floors: 2, homes: 22, year: '1874, converted 2028',
    lead: 'The old stables and carriage houses along the north wall, turned into {{artist studios and garden duplexes}}.',
    body: [
      'Les Ateliers line the north wall of the estate. Their brick and stone fronts and great carriage doors are kept; behind them the roofs have been opened to north light.',
      'Each atelier has a small walled garden, and the row looks out over Le Potager, the estate’s kitchen garden.',
    ],
    features: ['Brick and stone fronts', 'Carriage doors kept and reglazed', 'North-light roofs', 'Walled gardens', 'Faces the kitchen garden'],
    shots: ['Row of carriage doors in sun', 'Brick front with climbing rose', 'North-light roof from above', 'Walled garden gate', 'Atelier interior with easel'],
  },
];

// ---------------------------------------------------------------- gardens
export const gardens = [
  {
    slug: 'grande-cour', name: 'La Grande Cour', size: '1.2 ha', season: 'All year', trees: 64,
    lead: 'The great front yard: a gravel parterre, {{two lime-tree alleys}} and a fountain on the axis of Le Grand Valcourt.',
    body: ['La Grande Cour is the heart of the estate and the first thing every visitor sees. Clipped box parterres frame two lawns, and sixty-four lime trees form the alleys that lead to the main door.', 'At the centre, the fountain plays from April to October and is lit at night.'],
    features: ['64 pleached lime trees', 'Box parterres and lawns', 'Central fountain, lit at night', 'Benches in oak and stone', 'Gravel walks raked each morning'],
    shots: ['Yard from the roof, parterre pattern', 'Lime alley in summer shade', 'Fountain lit at night', 'Gravel walk with long shadows', 'Bench under the limes'],
  },
  {
    slug: 'jardin-d-hiver', name: "Le Jardin d'Hiver", size: '420 m²', season: 'October to April', trees: 22,
    lead: 'The winter garden inside L’Orangerie: citrus, palms and {{a long table where residents read through grey afternoons}}.',
    body: ['When the yard goes bare, life moves into Le Jardin d’Hiver. Lemon, bitter orange and kumquat trees spend the winter here, alongside palms and tree ferns.', 'It stays at sixteen degrees through the coldest weeks.'],
    features: ['Citrus collection', 'Palms and tree ferns', 'Kept at 16 °C in winter', 'Reading table and armchairs', 'Opens onto the café'],
    shots: ['Lemon tree under glass', 'Reading chairs among palms', 'Condensation on the glass, winter', 'Tree fern fronds close-up', 'Long table set for tea'],
  },
  {
    slug: 'toits-verts', name: 'Les Toits Verts', size: '2,600 m²', season: 'March to November', trees: 40,
    lead: 'The planted roofs across the estate: {{meadows, beehives, birches}} and terraces among the chimney stacks.',
    body: ['Every flat roof at Valcourt is planted. Wildflower meadows cool the homes below, and eight beehives produce the honey sold at the café.', 'Shared terraces on Pavillon Est and Pavillon Ouest are open to all residents.'],
    features: ['Wildflower meadows', 'Eight beehives', 'Birch groves on the penthouses', 'Shared terraces on both wings', 'Rainwater kept for the yard'],
    shots: ['Wildflower roof with chimneys', 'Beehives at sunrise', 'Birches on a penthouse garden', 'Shared terrace with loungers', 'Rooftops of Paris beyond the meadow'],
  },
  {
    slug: 'potager', name: 'Le Potager', size: '900 m²', season: 'All year', trees: 18,
    lead: 'The kitchen garden behind Les Ateliers, where {{residents keep plots}} and the café picks its herbs.',
    body: ['Le Potager is laid out in the old French way, with raised beds edged in chestnut and espaliered pears along the walls.', 'Residents can take a plot each spring; the rest feeds the café.'],
    features: ['Raised chestnut beds', 'Espaliered pears and apples', 'Residents’ plots each spring', 'Herb garden for the café', 'Tool shed and potting bench'],
    shots: ['Raised beds in morning light', 'Espaliered pear on the wall', 'Hands in soil with seedlings', 'Potting bench with clay pots', 'Basket of harvested vegetables'],
  },
  {
    slug: 'cour-des-tilleuls', name: 'La Cour des Tilleuls', size: '640 m²', season: 'All year', trees: 9,
    lead: 'A small quiet courtyard behind Le Grand Valcourt, shaded by {{nine old lime trees}} and a stone basin.',
    body: ['La Cour des Tilleuls is the estate’s quiet room. Nine lime trees older than the buildings shade a mossy court with a single stone basin.', 'It is kept free of events. People come here to read, think or nap.'],
    features: ['Nine lime trees over a century old', 'Moss and stone paving', 'Stone basin', 'No events, always quiet', 'Reached through the main hall'],
    shots: ['Old lime trees over moss', 'Stone basin with leaves', 'Reader on a bench in shade', 'Light through lime leaves', 'Courtyard from a window above'],
  },
];

// ---------------------------------------------------------------- shared spaces
export const spaces = [
  { slug: 'bibliotheque', name: 'La Bibliothèque', where: 'Pavillon Ouest, ground floor', hours: '7:00 to 23:00', lead: 'Oak shelves, a fire in winter and {{four thousand books}} chosen by a Paris bookseller.', body: ['The library runs the length of the west wing ground floor. Its shelves were stocked by the bookseller of the rue de Passy and are refreshed each season.', 'Long tables for working, deep chairs for reading, and a fire from November to March.'], features: ['4,000 books, refreshed each season', 'Working tables with lamps', 'Fireplace', 'Quiet hours after 21:00'], shots: ['Library shelves with ladder', 'Fireplace and armchairs', 'Reading lamp on oak table', 'Window seat over the yard'] },
  { slug: 'piscine', name: 'La Piscine', where: 'Under Pavillon Est', hours: '6:30 to 22:00', lead: '{{A 25 metre pool under stone vaults}}, lit from above by a light well open to the yard.', body: ['The pool sits beneath the east wing in vaults of pale stone. Daylight falls into it from a light well planted with ferns.', 'Beside it are a hammam, a sauna and two treatment rooms.'], features: ['25 m pool', 'Hammam and sauna', 'Treatment rooms', 'Light well with ferns'], shots: ['Pool under stone vaults', 'Light falling into the water', 'Hammam in pale marble', 'Towels folded on oak'] },
  { slug: 'salon', name: 'Le Salon des Résidents', where: 'Le Grand Valcourt, ground floor', hours: 'Always open', lead: 'The estate’s drawing room: sofas, a piano, newspapers and {{coffee from seven each morning}}.', body: ['Le Salon is where neighbours meet. It looks onto the fountain through four tall windows.', 'There is a piano, the morning papers and a coffee bar staffed until noon.'], features: ['Grand piano', 'Morning coffee bar', 'Daily newspapers', 'Bookable for private dinners'], shots: ['Salon sofas facing the fountain', 'Grand piano by the window', 'Coffee bar at morning', 'Private dinner set-up'] },
  { slug: 'cinema', name: 'Le Cinéma', where: 'Le Grand Valcourt, lower floor', hours: 'Bookable', lead: '{{Twenty-four velvet seats}} and a programme of classics every Thursday night.', body: ['A small screening room with twenty-four seats in deep blue velvet.', 'Thursday nights show a classic from the estate’s film club; other nights it can be booked privately.'], features: ['24 velvet seats', 'Thursday film club', 'Private bookings', 'Projection in 4K'], shots: ['Velvet seats in blue light', 'Projector beam', 'Film club poster wall', 'Popcorn on a tray'] },
  { slug: 'salle-des-enfants', name: 'La Salle des Enfants', where: 'Pavillon Ouest, ground floor', hours: '8:00 to 20:00', lead: 'A playroom that {{opens straight onto the lawn}}, with a reading nook and a workshop for small hands.', body: ['The children’s room opens onto the west lawn so play can move in and out with the weather.', 'There is a reading nook, a craft workshop and supervised afternoons on Wednesdays.'], features: ['Direct access to the lawn', 'Reading nook', 'Craft workshop', 'Supervised Wednesday afternoons'], shots: ['Playroom opening to the lawn', 'Reading nook with cushions', 'Craft table with paper', 'Small boots by the door'] },
  { slug: 'cave', name: 'La Cave', where: 'Le Grand Valcourt, vaults', hours: 'By appointment', lead: 'The old vaulted cellars, {{kept at twelve degrees}}, with private lockers and a tasting table.', body: ['The 1872 cellars have been restored as a wine cave. Residents keep private lockers, and the cellar master holds tastings once a month.', 'The tasting table seats twelve under a brick vault.'], features: ['Kept at 12 °C', 'Private wine lockers', 'Monthly tastings', 'Tasting table for twelve'], shots: ['Brick vault with racks', 'Tasting table candlelit', 'Private locker doors', 'Glass of red on stone'] },
];

// ---------------------------------------------------------------- services
export const services = [
  { slug: 'conciergerie', name: 'La Conciergerie', stat: '24 h', statLabel: 'staffed every day', lead: 'A concierge desk in the entrance hall, {{day and night}}, for parcels, tables, tickets and everything in between.', body: ['Our concierges know the quartier and the city. They take deliveries, book restaurants and theatre, and arrange anything from a florist to a locksmith.'], how: 'Speak to the desk, call extension 1, or write through the residents’ app.', shots: ['Concierge desk in stone hall', 'Parcel room with oak shelves', 'Keys on brass hooks'] },
  { slug: 'menage', name: 'Le Ménage', stat: '7 days', statLabel: 'housekeeping on request', lead: 'Housekeeping, laundry and pressing by {{the estate’s own team}}.', body: ['Our housekeepers work only at Valcourt. They can come daily, weekly or for a single visit, and the laundry returns pressed within a day.'], how: 'Book a visit at the concierge or in the residents’ app.', shots: ['Pressed linen folded', 'Housekeeper’s trolley', 'Made bed with morning light'] },
  { slug: 'chauffeur', name: 'Le Chauffeur', stat: '3 cars', statLabel: 'electric, on call', lead: '{{Three electric cars and their drivers}}, for airports, evenings out and the school run.', body: ['The estate keeps three electric cars with drivers. Book them by the hour or for set journeys such as Roissy and Orly.'], how: 'Book at least two hours ahead through the concierge.', shots: ['Electric car at the gate', 'Driver holding the door', 'Rear seat with city lights'] },
  { slug: 'bien-etre', name: 'Le Bien-être', stat: '6', statLabel: 'coaches and therapists', lead: 'Personal training, yoga in the yard, massage and physiotherapy {{beside the pool}}.', body: ['Six coaches and therapists work from the treatment rooms by La Piscine. In summer, yoga moves out to the lawn at seven each morning.'], how: 'Reserve sessions in the residents’ app.', shots: ['Yoga on the lawn at dawn', 'Treatment room with linen', 'Stretching by the pool'] },
  { slug: 'gardiennage', name: 'Le Gardiennage', stat: '1', statLabel: 'gate, always watched', lead: 'One gate, watched day and night, and {{a team that knows every resident by name}}.', body: ['The estate has a single entrance on the rue des Tilleuls-Hauts. It is staffed at all hours, and visitors are always announced.'], how: 'Register guests in advance with the concierge.', shots: ['Iron gate at night with lanterns', 'Gatehouse window', 'Guard greeting a resident'] },
];

// ---------------------------------------------------------------- stories
export const stories = [
  { slug: 'la-fontaine', title: 'The fountain that was [[buried twice]]', cat: 'Histoire', date: 'March 2027', read: '6 min', lead: 'Twice the fountain at the centre of La Grande Cour vanished under soil. {{Twice it was found again.}}', body: ['In 1916 the family that owned Valcourt filled the fountain with earth and planted potatoes in it. The war needed food more than it needed water features.', 'Sixty years later a developer buried it again, this time under a car park. It took the restorers of 2026 three weeks with brushes to bring its basin back to light.', 'The carved dolphins at its centre were found in pieces in the cellar of Les Ateliers, wrapped in newspaper from 1974.'], quote: 'We found the dolphins [[wrapped in Le Monde]], still smelling faintly of oil.' },
  { slug: 'les-tilleuls', title: 'Nine trees [[older than the house]]', cat: 'Jardins', date: 'April 2027', read: '4 min', lead: 'The lime trees of La Cour des Tilleuls were planted {{before the first stone of Le Grand Valcourt was laid}}.', body: ['When the architect Émile Varenne drew the plans in 1869, he moved the whole house four metres to save nine young lime trees.', 'They are now over a hundred and sixty years old. Each autumn our head gardener climbs them with a rope and a saw, and talks to them, she says, as you would to old relatives.'], quote: 'He moved a house [[to save nine trees]]. We will not be the ones to cut them.' },
  { slug: 'le-miel', title: 'Honey from the rooftops', cat: 'Vie', date: 'June 2027', read: '5 min', lead: 'Eight hives on Les Toits Verts produce {{about two hundred jars a year}}. Here is how.', body: ['The bees forage within three kilometres: the Bois de Boulogne, the gardens of the 16th and our own meadows on the roofs.', 'The honey is pale in spring and dark in late summer, when the lime trees flower. Residents get the first jars.'], quote: 'Paris honey tastes of [[lime blossom and chestnut]], and a little of the river.' },
  { slug: 'l-escalier', title: 'Restoring the oval stair', cat: 'Architecture', date: 'September 2027', read: '7 min', lead: 'One hundred and twelve steps, forty-two iron balusters and {{two years of patient work}}.', body: ['The oval stair of Le Grand Valcourt had been boxed in during the 1970s. When the panels came off, almost all the original ironwork was still there.', 'Each baluster was taken to a forge in Burgundy, cleaned, repaired and returned. The oak handrail was carved again from a single plank.'], quote: 'The ironwork was [[hiding, not lost]]. It only needed someone to look.' },
  { slug: 'le-premier-hiver', title: 'The [[first winter]] in L’Orangerie', cat: 'Jardins', date: 'December 2027', read: '5 min', lead: 'Moving {{forty citrus trees}} indoors in {{a single November night}}.', body: ['The citrus trees spend summer along the yard and winter under glass. Moving them takes a team of eight, two trolleys and a long night.', 'This first winter we lost none. The kumquats even flowered in January.'], quote: 'At three in the morning we were [[pushing lemon trees across the gravel]] by lantern.' },
  { slug: 'les-ateliers', title: 'From horses to painters', cat: 'Histoire', date: 'February 2028', read: '6 min', lead: 'The carriage houses held twelve horses in 1880. Today they hold {{a sculptor, two painters and a violin maker}}.', body: ['The stable fittings are gone, but the iron rings in the walls remain, and the cobbles of the old wash bay are now a floor.', 'We kept the great doors. On warm days the whole row stands open onto Le Potager.'], quote: 'There are still [[horseshoe marks]] on the threshold stones.' },
  { slug: 'le-concierge', title: '[[Twenty-four hours]] at the desk', cat: 'Personnes', date: 'March 2028', read: '8 min', lead: 'A day and a night with the concierges of Valcourt: parcels, keys, lost cats and {{one marriage proposal}}.', body: ['The desk opens at no hour, because it never closes. Three shifts share the day.', 'Between 6 and 7 in the morning, the most common request is a taxi. Between 2 and 3 at night, it is a key.'], quote: 'You learn a building [[by its night sounds]].' },
  { slug: 'la-pierre', title: 'The stone and [[where it came from]]', cat: 'Architecture', date: 'May 2028', read: '5 min', lead: 'Every new stone at Valcourt comes from {{the same quarry seam}} as the stones of 1872.', body: ['Lutetian limestone was quarried under Paris itself for centuries. Ours comes from a quarry in the Oise that cuts the same bed.', 'New stone starts out bright and creamy and will weather to the grey of the old house within about a decade.'], quote: 'In ten years [[nobody will be able to tell]] which wall is new.' },
];

// ---------------------------------------------------------------- people
export const people = [
  { slug: 'margaux-delaunay', name: 'Margaux Delaunay', role: 'Head gardener', since: 'Since 2025', lead: 'Margaux has looked after the gardens {{since before the first resident arrived}}.', quote: 'A garden is never finished. That is [[the whole pleasure]] of it.', body: ['She trained at the École du Breuil and spent ten years at the Jardin du Luxembourg before coming to Valcourt.', 'She knows each of the sixty-four lime trees by its number, and a few of them by name.'], loves: ['grande-cour', 'cour-des-tilleuls', 'potager'] },
  { slug: 'hugo-marchetti', name: 'Hugo Marchetti', role: 'Chief concierge', since: 'Since 2026', lead: 'Hugo runs the desk, and through the desk, {{much of the estate}}.', quote: 'The best service is the kind [[you never notice]].', body: ['Hugo came from twenty years at a palace hotel on the avenue Montaigne.', 'He keeps a notebook of every resident’s preferences, written in a code nobody else can read.'], loves: ['salon', 'grande-cour', 'cave'] },
  { slug: 'claire-varenne', name: 'Claire Varenne', role: 'Architect of the restoration', since: '2023 to 2028', lead: 'Claire is the great-great-granddaughter of Émile Varenne, who {{drew Le Grand Valcourt in 1869}}.', quote: 'I had [[his drawings on my wall]] since I was a child.', body: ['She led the restoration from the first survey to the last stone.', 'Her rule was simple: repair before replacing, and replace only with the same material.'], loves: ['cour-des-tilleuls', 'orangerie', 'grande-cour'] },
  { slug: 'theo-lambert', name: 'Théo Lambert', role: 'Resident, Les Ateliers', since: 'Resident', lead: 'Théo is {{a violin maker}} who works behind the great doors of atelier number four.', quote: 'The north light is perfect for varnish. [[It never lies to you.]]', body: ['He moved his workshop from the 11th arrondissement for the light and the quiet.', 'In summer the doors stay open and the sound of tuning drifts over Le Potager.'], loves: ['potager', 'toits-verts', 'jardin-d-hiver'] },
  { slug: 'ines-belkacem', name: 'Inès Belkacem', role: 'Resident, Le Grand Valcourt', since: 'Resident', lead: 'Inès lives on {{the étage noble}} with her two daughters and a very old cat.', quote: 'The girls learned to ride bicycles [[in the lime alleys]].', body: ['A surgeon at the Hôpital Ambroise-Paré, she chose Valcourt for its calm after long shifts.', 'She swims at six every morning, before the pool opens to everyone else.'], loves: ['grande-cour', 'piscine', 'bibliotheque'] },
  { slug: 'jean-baptiste-roux', name: 'Jean-Baptiste Roux', role: 'Cellar master', since: 'Since 2027', lead: 'Jean-Baptiste looks after La Cave and runs {{the monthly tastings}}.', quote: 'A cellar is [[a library you are allowed to drink]].', body: ['He was a sommelier in Lyon and Bordeaux before moving north.', 'His tastings are known for starting with a story and ending with a song.'], loves: ['cave', 'salon', 'jardin-d-hiver'] },
  { slug: 'amelie-fournier', name: 'Amélie Fournier', role: 'Beekeeper', since: 'Since 2027', lead: 'Amélie keeps {{the eight hives}} on Les Toits Verts.', quote: '[[The bees decide the calendar.]] I just follow them.', body: ['She keeps hives across the west of Paris, from rooftops to cemetery walls.', 'Twice a year she opens the hives for residents’ children in tiny white suits.'], loves: ['toits-verts', 'potager', 'grande-cour'] },
  { slug: 'louis-perrin', name: 'Louis Perrin', role: 'Resident, Pavillon Est', since: 'Resident', lead: 'Louis is {{a retired bookseller}} who helped stock La Bibliothèque.', quote: 'I chose the books [[I wished someone had handed me]] at twenty.', body: ['He ran a bookshop on the rue de Passy for forty years.', 'Every Sunday he leaves a book on a bench in the yard with a note for whoever finds it.'], loves: ['bibliotheque', 'cour-des-tilleuls', 'salon'] },
];

export const testimonials = [
  { q: 'We came to see one apartment and stayed an hour on a bench under the limes. [[That was the decision, really.]]', who: 'Inès Belkacem', where: 'Le Grand Valcourt' },
  { q: 'It is [[the quietest place I have lived in Paris]], and I have lived in six arrondissements.', who: 'Louis Perrin', where: 'Pavillon Est' },
  { q: 'North light, a walled garden and neighbours who knock before they come in. [[A violin maker needs nothing more.]]', who: 'Théo Lambert', where: 'Les Ateliers' },
];

// ---------------------------------------------------------------- quartier
export const places = [
  { name: 'Marché des Tilleuls', type: 'Market', walk: 3, x: 38, y: 58 },
  { name: 'École Varenne', type: 'School', walk: 5, x: 22, y: 40 },
  { name: 'Boulangerie Moreau', type: 'Bakery', walk: 2, x: 55, y: 66 },
  { name: 'Bois de Boulogne', type: 'Park', walk: 9, x: 8, y: 22 },
  { name: 'Métro La Muette', type: 'Metro', walk: 6, x: 70, y: 48 },
  { name: 'Théâtre du Ranelagh', type: 'Theatre', walk: 7, x: 64, y: 28 },
  { name: 'Café de la Pompe', type: 'Café', walk: 4, x: 48, y: 30 },
  { name: 'Quai de la Seine', type: 'River', walk: 12, x: 88, y: 76 },
];

export const availability = [
  { res: 'appartement', ref: 'GV-204', building: 'grand-valcourt', floor: '2nd', surface: '212 m²', beds: 4, status: 'Available' },
  { res: 'pied-a-terre', ref: 'PE-312', building: 'pavillon-est', floor: '3rd', surface: '54 m²', beds: 1, status: 'Available' },
  { res: 'duplex-sous-les-toits', ref: 'GV-607', building: 'grand-valcourt', floor: '6th to 7th', surface: '158 m²', beds: 3, status: 'Reserved' },
  { res: 'atelier', ref: 'AT-04', building: 'ateliers', floor: 'Ground and 1st', surface: '118 m²', beds: 2, status: 'Available' },
  { res: 'appartement', ref: 'PO-205', building: 'pavillon-ouest', floor: '2nd', surface: '96 m²', beds: 2, status: 'Available' },
  { res: 'penthouse-jardin', ref: 'GV-702', building: 'grand-valcourt', floor: '7th and roof', surface: '284 m²', beds: 5, status: 'Last one' },
  { res: 'pied-a-terre', ref: 'PO-118', building: 'pavillon-ouest', floor: '1st', surface: '49 m²', beds: 1, status: 'Reserved' },
  { res: 'appartement-haussmann', ref: 'GV-209', building: 'grand-valcourt', floor: '2nd', surface: '236 m²', beds: 4, status: 'Available' },
];

export const life = [
  { time: 'Matin', hour: '07:00', place: 'La Grande Cour', href: 'jardins/grande-cour/', text: 'Yoga on the lawn, coffee in Le Salon, the gravel raked smooth before anyone walks on it.', shot: 'Morning mist over the lawn with yoga mats' },
  { time: 'Midi', hour: '12:30', place: 'La Cour des Tilleuls', href: 'jardins/cour-des-tilleuls/', text: 'Lunch under the limes, children home from École Varenne, the fountain at full height.', shot: 'Lunch table under the lime trees' },
  { time: 'Après-midi', hour: '16:00', place: 'La Piscine', href: 'espaces/piscine/', text: 'Lengths under the stone vaults while the light well throws the yard onto the water.', shot: 'Swimmer in the vaulted pool, light from above' },
  { time: 'Soir', hour: '19:00', place: 'La Cave', href: 'espaces/cave/', text: 'Long western light on Pavillon Ouest, a tasting in La Cave, the windows of the library glowing.', shot: 'Golden light on the west façade' },
  { time: 'Nuit', hour: '23:00', place: 'La Fontaine', href: 'histoires/la-fontaine/', text: 'The fountain lit, the gate watched, one lamp still burning in atelier number four.', shot: 'Fountain lit at night, windows glowing' },
  { time: 'Dimanche', hour: '10:00', place: 'Le Potager', href: 'jardins/potager/', text: 'Market baskets filled in the kitchen garden, and a long table set for whoever comes.', shot: 'Hands picking tomatoes in the kitchen garden' },
];

export const numbers = [
  { n: 212, suffix: '', label: 'Residences across five buildings' },
  { n: 1.2, suffix: ' ha', label: 'Of gardens, yards and planted roofs', dec: 1 },
  { n: 137, suffix: '', label: 'Trees on the estate' },
  { n: 1872, suffix: '', label: 'The year Le Grand Valcourt was built', plain: true },
];
