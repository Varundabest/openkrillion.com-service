// Original OpenKrillion practice sets (MIT, written for this fork). Tiers are
// editorial guesses at how rare each answer is; the sample set in demo.mjs is
// included so practice always has something to dive into.
import { DEMO } from './demo.mjs';

// Compact form: each tier lists answers separated by "|"; aliases follow "=" and are separated by "/".
// Example: "Mashed potatoes=mashed/mash|French fries=fries".
const TIER_KEYS = { p: 'plankton', t: 'tooclever', s: 'schooler', r: 'rare', d: 'deepcut', k: 'krillion' };
function prompt(id, text, tiers) {
  const answers = [];
  for (const [key, list] of Object.entries(tiers)) for (const item of list.split('|')) {
    const [answer, aliases = ''] = item.split('=');
    const names = aliases ? aliases.split('/').map(a => a.trim()) : [];
    // "Salt and pepper" should also match "salt & pepper".
    for (const name of [answer, ...names]) if (/ and /i.test(name)) names.push(name.replace(/ and /gi, ' & '));
    answers.push({ answer: answer.trim(), tier: TIER_KEYS[key], aliases: names });
  }
  return { id, text, answers };
}

const SETS = [
  [
    prompt('b1p1', 'Name a planet or dwarf planet', {
      p: 'Mars|Jupiter|Earth|Saturn', s: 'Venus|Mercury|Neptune|Uranus', t: 'Pluto', r: 'Ceres|Eris',
      d: 'Makemake|Haumea|Quaoar|Sedna', k: 'Gonggong' }),
    prompt('b1p2', 'Name a musical instrument with strings', {
      p: 'Guitar|Violin', s: 'Piano|Cello|Harp|Bass guitar=bass/electric bass|Ukulele|Banjo',
      r: 'Viola|Mandolin|Sitar|Double bass=upright bass/contrabass|Lute|Oud|Harpsichord|Zither|Erhu',
      d: 'Bouzouki|Balalaika|Hurdy-gurdy|Koto|Dulcimer=hammered dulcimer/appalachian dulcimer|Pipa|Theorbo|Kantele|Charango|Shamisen|Kora',
      k: 'Nyckelharpa' }),
    prompt('b1p3', 'Name a US state capital', {
      p: 'Sacramento|Austin|Boston|Atlanta', s: 'Denver|Phoenix|Nashville|Albany|Honolulu|Springfield',
      r: 'Tallahassee|Harrisburg|Olympia|Salt Lake City|Columbus|Indianapolis|Lansing|Madison|Raleigh|Richmond|Baton Rouge|Annapolis|Trenton|Hartford|Providence|Saint Paul=st paul|Des Moines|Oklahoma City|Little Rock|Jackson|Montgomery|Columbia|Lincoln|Topeka|Santa Fe|Carson City|Boise|Juneau|Cheyenne|Helena|Salem',
      d: 'Pierre|Bismarck|Augusta|Concord|Frankfort|Jefferson City|Charleston|Dover', k: 'Montpelier' }),
    prompt('b1p4', 'Name a type of cheese', {
      p: 'Cheddar|Mozzarella|Swiss|Parmesan=parmigiano reggiano/parmigiano|American',
      s: 'Brie|Gouda|Feta|Provolone|Pepper jack|Colby|Monterey Jack|Ricotta|Cream cheese|Blue cheese',
      r: 'Gruyère=gruyere|Camembert|Havarti|Manchego|Roquefort|Gorgonzola|Halloumi|Emmental|Stilton|Pecorino=pecorino romano|Mascarpone|Burrata|Edam|Limburger|Jarlsberg|Asiago|Fontina|Cotija|Queso fresco|Oaxaca|Paneer|Goat cheese=chevre',
      d: 'Taleggio|Comté=comte|Raclette|Reblochon|Époisses=epoisses|Wensleydale|Mimolette|Vacherin Mont d\'Or=vacherin|Stinking Bishop|Caciocavallo|Lancashire|Red Leicester',
      k: 'Casu marzu' }),
    prompt('b1p5', 'Name something you might find in a toolbox', {
      p: 'Hammer|Screwdriver|Wrench|Pliers|Tape measure=measuring tape',
      s: 'Nails|Screws|Level|Allen key=allen wrench/hex key|Utility knife=box cutter|Duct tape',
      r: 'Socket set=socket wrench/ratchet|Vise grips=locking pliers|Chisel|Hacksaw|Stud finder|Pencil|Flashlight|Zip ties|Wire cutters|Sandpaper|Electrical tape|Crowbar=pry bar',
      d: 'Awl|Nail set|Multimeter|Center punch|Torx bit|Bradawl|Spokeshave|Wire stripper', k: 'Feeler gauge' }),
    prompt('b1p6', 'Name a play by William Shakespeare', {
      p: 'Romeo and Juliet|Hamlet|Macbeth',
      s: 'Othello|King Lear|A Midsummer Night\'s Dream=midsummer nights dream|Julius Caesar|The Tempest',
      r: 'Twelfth Night|Much Ado About Nothing|The Merchant of Venice=merchant of venice|As You Like It|The Taming of the Shrew=taming of the shrew|Richard III|Henry V|Antony and Cleopatra',
      d: 'Coriolanus|Titus Andronicus|The Winter\'s Tale=winters tale|Measure for Measure|Cymbeline|Love\'s Labour\'s Lost=loves labours lost|Troilus and Cressida|All\'s Well That Ends Well=alls well that ends well|The Two Gentlemen of Verona=two gentlemen of verona|The Comedy of Errors=comedy of errors|King John|Henry VIII|Richard II|Henry IV|Henry VI|The Merry Wives of Windsor=merry wives of windsor|Timon of Athens|Pericles',
      k: 'The Two Noble Kinsmen=two noble kinsmen' }),
    prompt('b1p7', 'Name a dog breed', {
      p: 'Labrador=labrador retriever/lab|Golden retriever|German shepherd|Poodle|Bulldog|Chihuahua',
      s: 'Beagle|Husky=siberian husky|Pug|Dachshund=wiener dog|Rottweiler|Boxer|Corgi|Pit bull=pitbull|Great Dane|Shih Tzu|Yorkshire terrier=yorkie',
      r: 'Dalmatian|Border collie|Doberman=dobermann/doberman pinscher|Saint Bernard=st bernard|Bernese mountain dog|Australian shepherd|Greyhound|Basset hound|Pomeranian|Maltese|Cocker spaniel|Shiba Inu|Akita|Newfoundland|Samoyed|Bloodhound|Whippet|Chow chow|Schnauzer',
      d: 'Basenji|Weimaraner|Vizsla|Rhodesian ridgeback|Afghan hound|Shar Pei|Borzoi|Komondor|Puli|Xoloitzcuintli=xolo|Leonberger|Lagotto Romagnolo|Otterhound|Azawakh|Bergamasco',
      k: 'Norwegian Lundehund=lundehund' }),
  ],
  [
    prompt('b2p1', 'Name a fruit that is red', {
      p: 'Apple|Strawberry|Cherry', s: 'Raspberry|Watermelon|Cranberry|Pomegranate', t: 'Tomato',
      r: 'Red grapes=grapes/grape|Plum|Red currant=redcurrant|Lingonberry|Goji berry=goji|Dragon fruit=pitaya|Lychee|Rambutan|Mulberry|Blood orange',
      d: 'Barberry|Acerola|Jujube|Rose hip=rosehip|Cornelian cherry|Salmonberry|Surinam cherry', k: 'Miracle fruit=miracle berry' }),
    prompt('b2p2', 'Name a famous painter', {
      p: 'Leonardo da Vinci=da vinci/leonardo|Vincent van Gogh=van gogh|Pablo Picasso=picasso',
      s: 'Michelangelo|Claude Monet=monet|Rembrandt|Salvador Dalí=dali|Frida Kahlo=frida|Andy Warhol=warhol',
      r: 'Georgia O\'Keeffe=okeeffe|Johannes Vermeer=vermeer|Edvard Munch=munch|Jackson Pollock=pollock|Henri Matisse=matisse|Paul Cézanne=cezanne|Gustav Klimt=klimt|Raphael|Edgar Degas=degas|Pierre-Auguste Renoir=renoir|Caravaggio|Francisco Goya=goya|Wassily Kandinsky=kandinsky|Mark Rothko=rothko|Bob Ross|Banksy|Edward Hopper=hopper|Norman Rockwell|Jean-Michel Basquiat=basquiat|Sandro Botticelli=botticelli|Diego Rivera|Paul Gauguin=gauguin|Hokusai|René Magritte=magritte',
      d: 'Hieronymus Bosch=bosch|Pieter Bruegel=bruegel/brueghel|Artemisia Gentileschi=gentileschi|Egon Schiele=schiele|Caspar David Friedrich|J. M. W. Turner=turner/jmw turner|Hilma af Klint|Albrecht Dürer=durer/albrecht durer|Jan van Eyck=van eyck|El Greco|Titian|Diego Velázquez=velazquez|Amedeo Modigliani=modigliani|Tamara de Lempicka|Kazimir Malevich=malevich',
      k: 'Ivan Aivazovsky=aivazovsky' }),
    prompt('b2p3', 'Name a word that rhymes with "cat"', {
      p: 'Hat|Bat|Rat|Mat|Sat|Fat', s: 'Pat|Chat|Flat|That|Vat|Splat|Brat|Spat',
      r: 'Acrobat|Format|Combat|Diplomat|Habitat|Thermostat|Doormat|Copycat|Wombat|Cravat|Sprat|Gnat|Begat|Drat|Bobcat|Tomcat|Welcome mat',
      d: 'Autocrat|Aristocrat|Laundromat|Technocrat|Concordat|Hazmat|Bureaucrat|Democrat|Plutocrat|Ararat', k: 'Ziggurat' }),
    prompt('b2p4', 'Name a bone in the human body', {
      p: 'Skull=cranium|Femur|Rib=ribs|Spine=backbone',
      s: 'Tibia|Fibula|Humerus|Pelvis=hip bone|Jaw=jawbone/mandible|Collarbone=clavicle|Kneecap=patella|Radius|Ulna|Sternum=breastbone|Vertebra=vertebrae',
      r: 'Scapula=shoulder blade|Coccyx=tailbone|Sacrum|Phalanges=phalanx|Metacarpals=metacarpal|Metatarsals=metatarsal|Carpals=carpal|Tarsals=tarsal|Calcaneus=heel bone|Stapes=stirrup|Hyoid|Maxilla|Talus|Ilium',
      d: 'Incus=anvil|Malleus=hammer bone|Scaphoid|Lunate|Cuboid|Navicular|Sphenoid|Ethmoid|Vomer|Zygomatic=cheekbone|Occipital|Parietal|Trapezium|Capitate|Pisiform|Triquetrum|Ischium',
      k: 'Hamate' }),
    prompt('b2p5', 'Name a breakfast food', {
      p: 'Pancakes|Eggs|Bacon|Cereal|Waffles|Toast',
      s: 'Oatmeal=porridge|French toast|Bagel|Sausage|Hash browns|Yogurt=yoghurt|Muffin|Omelet=omelette|Breakfast burrito|Granola|Croissant|Donut=doughnut',
      r: 'Eggs Benedict|Grits|Biscuits and gravy|Avocado toast|Smoothie|Crepes=crepe|Quiche|Frittata|Shakshuka|Chilaquiles|Huevos rancheros|Scone|Congee',
      d: 'Kedgeree|Full English=full english breakfast|Kippers|Black pudding|Menemen|Natto|Dosa|Idli|Poha|Upma|Pão de queijo=pao de queijo|Johnnycake|Gallo pinto|Kaya toast',
      k: 'Scrapple' }),
    prompt('b2p6', 'Name a board game', {
      p: 'Monopoly|Chess|Checkers=draughts|Scrabble|Clue=cluedo|Candy Land',
      s: 'Sorry=sorry!|Risk|Trouble|Battleship|The Game of Life=life/game of life|Connect Four=connect 4|Catan=settlers of catan|Chutes and Ladders=snakes and ladders|Operation|Guess Who',
      r: 'Ticket to Ride|Pandemic|Backgammon|Go|Stratego|Mouse Trap|Othello=reversi|Mancala|Parcheesi|Ludo|Pictionary|Trivial Pursuit|Carcassonne|Codenames|Hungry Hungry Hippos|Mastermind|Chinese checkers|Axis and Allies',
      d: 'Gloomhaven|Terraforming Mars|Wingspan|Twilight Imperium|Agricola|Puerto Rico|Power Grid|Dominion|Azul|Diplomacy|Hnefatafl|Senet|Tigris and Euphrates|Brass|Shogi|Xiangqi',
      k: 'Crokinole' }),
    prompt('b2p7', 'Name a country in Africa', {
      p: 'Egypt|South Africa|Nigeria|Kenya',
      s: 'Morocco|Ethiopia|Ghana|Madagascar|Uganda|Somalia|Sudan|Libya|Algeria|Tanzania|Zimbabwe|Democratic Republic of the Congo=drc/congo/dr congo|Republic of the Congo',
      r: 'Senegal|Rwanda|Mali|Cameroon|Namibia|Botswana|Angola|Tunisia|Mozambique|Zambia|Ivory Coast=cote divoire|Chad|Niger|South Sudan|Liberia|Sierra Leone|Eritrea|Malawi|Burkina Faso|Gabon|Benin|Togo|Mauritania|Guinea|Mauritius|Seychelles',
      d: 'Djibouti|Lesotho|Eswatini=swaziland|Burundi|Gambia=the gambia|Equatorial Guinea|Guinea-Bissau=guinea bissau|Cape Verde=cabo verde|Central African Republic|São Tomé and Príncipe=sao tome and principe|Western Sahara',
      k: 'Comoros' }),
  ],
  [
    prompt('b3p1', 'Name a car brand', {
      p: 'Toyota|Ford|Honda|Tesla|Chevrolet=chevy|BMW',
      s: 'Mercedes-Benz=mercedes|Nissan|Audi|Jeep|Hyundai|Kia|Volkswagen=vw|Subaru|Lamborghini|Ferrari|Porsche|Dodge|Mazda',
      r: 'Volvo|Lexus|Cadillac|GMC|Buick|Lincoln|Jaguar|Land Rover|Bugatti|Maserati|Bentley|Rolls-Royce=rolls royce|Mitsubishi|Acura|Infiniti|Chrysler|Ram|Fiat|Mini|Peugeot|McLaren|Aston Martin|Rivian|Lucid|Genesis|Alfa Romeo|Renault',
      d: 'Koenigsegg|Pagani|Lancia|Saab|Pontiac|Oldsmobile|Plymouth|Saturn|Škoda=skoda|SEAT|Citroën=citroen|Dacia|Lotus|Opel|Holden|DeLorean|Hummer|Polestar|BYD|Tata|Mahindra',
      k: 'Studebaker' }),
    prompt('b3p2', 'Name a sport played with a ball', {
      p: 'Soccer=association football|Basketball|Baseball|Tennis|Football=american football',
      s: 'Volleyball|Golf|Bowling|Softball|Rugby|Cricket|Ping pong=table tennis|Dodgeball|Kickball|Pickleball',
      r: 'Lacrosse|Water polo|Handball|Squash|Field hockey|Polo|Racquetball|Billiards=pool/snooker|Croquet|Netball|Bocce|Wiffle ball=wiffleball|Four square|Tetherball|Paddle tennis|Padel',
      d: 'Jai alai|Hurling|Gaelic football|Pelota|Korfball|Pétanque=petanque|Bandy|Footvolley|Roundnet=spikeball|Teqball|Cuju',
      k: 'Sepak takraw' }),
    prompt('b3p3', 'Name a green vegetable', {
      p: 'Broccoli|Lettuce|Spinach|Peas|Cucumber|Green beans',
      s: 'Celery|Kale|Zucchini=courgette|Asparagus|Cabbage|Brussels sprouts|Green pepper=green bell pepper|Romaine', t: 'Avocado',
      r: 'Artichoke|Bok choy|Leek|Arugula=rocket|Swiss chard=chard|Edamame|Collard greens=collards|Snow peas|Watercress|Tomatillo|Fennel|Endive|Okra|Jalapeño=jalapeno',
      d: 'Kohlrabi|Romanesco|Gai lan=chinese broccoli|Fiddleheads=fiddlehead|Samphire|Purslane|Chayote|Bitter melon|Sorrel|Mizuna|Tatsoi|Nopales|Broccoli rabe=rapini',
      k: 'Celtuce' }),
    prompt('b3p4', 'Name something associated with Halloween', {
      p: 'Pumpkin|Candy|Costume=costumes|Ghost|Witch|Trick-or-treating=trick or treat',
      s: 'Skeleton|Bat|Vampire|Black cat|Zombie|Spider|Haunted house|Candy corn|Jack-o\'-lantern=jack o lantern|Mummy|Werewolf|Broomstick=broom|Cauldron',
      r: 'Scarecrow|Tombstone=gravestone|Cobweb=spider web|Caramel apple=candy apple|Bobbing for apples|Full moon|Frankenstein|Skull|Owl|Corn maze|Hayride|Mask|Pillowcase|Ouija board',
      d: 'Samhain|Barmbrack|Soul cakes|Will-o\'-the-wisp=will o the wisp|Banshee|Mischief Night|Day of the Dead=dia de los muertos|Turnip lantern',
      k: 'Guising' }),
    prompt('b3p5', 'Name a famous scientist', {
      p: 'Albert Einstein=einstein|Isaac Newton=newton|Marie Curie=curie|Charles Darwin=darwin',
      s: 'Nikola Tesla=tesla|Galileo=galileo galilei|Stephen Hawking=hawking|Thomas Edison=edison|Benjamin Franklin|Neil deGrasse Tyson|Bill Nye|Aristotle',
      r: 'Louis Pasteur=pasteur|Gregor Mendel=mendel|Niels Bohr=bohr|Richard Feynman=feynman|Rosalind Franklin|Carl Sagan=sagan|Johannes Kepler=kepler|Nicolaus Copernicus=copernicus|Michael Faraday=faraday|Alan Turing=turing|Ada Lovelace=lovelace|J. Robert Oppenheimer=oppenheimer|Jane Goodall|Max Planck=planck|Dmitri Mendeleev=mendeleev|Alexander Fleming=fleming|Archimedes|Werner Heisenberg=heisenberg|Erwin Schrödinger=schrodinger|Robert Hooke=hooke|Edwin Hubble=hubble|Rachel Carson|George Washington Carver|Ernest Rutherford=rutherford',
      d: 'Emmy Noether=noether|Lise Meitner=meitner|Paul Dirac=dirac|James Clerk Maxwell=maxwell|Antoine Lavoisier=lavoisier|Srinivasa Ramanujan=ramanujan|Barbara McClintock|Ignaz Semmelweis=semmelweis|Tycho Brahe|Henrietta Leavitt|Chien-Shiung Wu|Subrahmanyan Chandrasekhar=chandrasekhar|Alfred Wegener=wegener|Linus Pauling|Enrico Fermi=fermi|Carl Linnaeus=linnaeus',
      k: 'Ibn al-Haytham=alhazen/ibn al haytham' }),
    prompt('b3p6', 'Name an animal that lives in the ocean', {
      p: 'Shark|Whale|Dolphin|Fish|Octopus',
      s: 'Jellyfish|Sea turtle=turtle|Starfish=sea star|Crab|Seal|Squid|Clownfish|Stingray|Lobster|Seahorse|Orca=killer whale',
      r: 'Manatee|Walrus|Sea otter|Eel|Barracuda|Swordfish|Narwhal|Pufferfish=blowfish|Coral|Sea urchin|Sea lion|Manta ray|Anglerfish|Krill|Shrimp|Tuna|Blue whale|Beluga|Hammerhead shark=hammerhead',
      d: 'Nudibranch|Dugong|Vaquita|Oarfish|Sea cucumber|Cuttlefish|Ocean sunfish=mola mola/sunfish|Leafy sea dragon|Blobfish|Goblin shark|Frilled shark|Siphonophore|Sea pig|Mantis shrimp|Coelacanth|Lamprey|Giant isopod',
      k: 'Yeti crab' }),
    prompt('b3p7', 'Name a word that starts with Q', {
      p: 'Queen|Quiet|Question|Quick|Quilt|Quarter',
      s: 'Quack|Quit|Quiz|Quite|Quail|Quality|Quote|Quest|Quarrel|Quantity|Queasy|Queue|Quarantine',
      r: 'Quench|Quirky|Quiver|Quartz|Quaint|Quill|Quasar|Quorum|Quinoa|Quarry|Quadrant|Quiche|Quantum|Quadruple|Quotient|Quibble|Quell|Qualm|Quintessential|Quandary',
      d: 'Quixotic|Quotidian|Quagmire|Quidnunc|Quisling|Quokka|Quetzal|Quoin|Quahog|Quince|Quinquennial|Quiescent',
      k: 'Quockerwodger' }),
  ],
  [
    prompt('b4p1', 'Name a wizard or witch from a book, film or legend', {
      p: 'Harry Potter|Gandalf|Merlin',
      s: 'Hermione Granger=hermione|Albus Dumbledore=dumbledore|Voldemort|Ron Weasley|Sabrina|Wicked Witch of the West|Glinda|Doctor Strange',
      r: 'Severus Snape=snape|Saruman|Rincewind|Elphaba|Morgan le Fay|Howl|Jafar|Prospero|Raistlin|Baba Yaga|Circe|Rasputin',
      d: 'Ged=sparrowhawk|Tim the Enchanter|Radagast|Allanon|Medea|Elminster|Mordenkainen|Morgause|Belgarath',
      k: 'Granny Weatherwax=esme weatherwax' }),
    prompt('b4p2', 'Name something that is yellow', {
      p: 'Banana|Sun|Lemon|School bus|Corn',
      s: 'Sunflower|Rubber duck|Taxi=cab/taxi cab|Cheese|Butter|Mustard|Egg yolk=yolk|Pencil|Smiley face|Gold|Sponge|Pineapple',
      r: 'Canary|Daffodil|Highlighter|Bee|Tennis ball|Caution sign|Mango|Lemonade|Dandelion|Yellow jacket|Turmeric|Yellow card|Saffron|Buttercup',
      d: 'Sulfur=sulphur|Goldfinch|Forsythia|Canola=rapeseed|Mimosa|Citrine|Topaz|Yellow submarine|Chrysanthemum|Goldenrod',
      k: 'Orpiment' }),
    prompt('b4p3', 'Name a city in Europe', {
      p: 'Paris|London|Rome|Berlin|Madrid',
      s: 'Barcelona|Amsterdam|Venice|Vienna|Prague|Athens|Dublin|Lisbon|Moscow|Milan|Munich|Florence|Brussels|Stockholm',
      r: 'Copenhagen|Budapest|Edinburgh|Oslo|Helsinki|Warsaw|Krakow=kraków/cracow|Zurich|Geneva|Naples|Seville|Porto|Manchester|Liverpool|Hamburg|Frankfurt|Lyon|Marseille|Nice|Istanbul|Reykjavik|Salzburg|Bruges|Dubrovnik|Valencia|Kyiv=kiev|Belgrade|Bucharest|Sofia|Tallinn|Riga|Vilnius|Glasgow|Cologne|Antwerp',
      d: 'Ljubljana|Bratislava|Chișinău=chisinau|Skopje|Tirana|Sarajevo|Podgorica|Valletta|Andorra la Vella|Vaduz|Luxembourg|Tromsø=tromso|Gdańsk=gdansk|Granada|Bologna|Ghent|Thessaloniki|Plovdiv|Kotor|Hallstatt|Mostar|Tartu',
      k: 'Gjirokastër=gjirokaster/gjirokastra' }),
    prompt('b4p4', 'Name a type of tree', {
      p: 'Oak|Pine|Maple|Palm=palm tree|Apple tree',
      s: 'Birch|Willow|Redwood|Cherry tree=cherry|Elm|Spruce|Fir|Cedar|Sequoia|Aspen|Ash', t: 'Christmas tree',
      r: 'Magnolia|Cypress|Dogwood|Sycamore|Poplar|Hickory|Walnut|Beech|Chestnut|Hemlock|Juniper|Eucalyptus|Baobab|Banyan|Larch|Cottonwood|Mahogany|Teak|Linden|Ginkgo|Olive tree=olive|Joshua tree|Sassafras|Bonsai',
      d: 'Hornbeam|Rowan|Alder|Tamarack|Catalpa|Tupelo|Sweetgum|Hackberry|Ironwood|Yew|Bristlecone pine|Monkey puzzle|Dragon blood tree|Kapok|Osage orange|Paulownia|Tulip tree|Ailanthus=tree of heaven',
      k: 'Wollemi pine' }),
    prompt('b4p5', 'Name a style of dance', {
      p: 'Ballet|Hip hop|Salsa|Tango|Waltz',
      s: 'Tap=tap dance|Breakdancing=breaking/breakdance|Swing|Line dancing|Macarena|Cha-cha=cha cha/cha cha cha|Floss|Twist|Disco|Square dance|Moonwalk|Conga|Jazz|Ballroom',
      r: 'Foxtrot|Rumba|Samba|Flamenco|Polka|Jitterbug|Lindy hop|Charleston|Hula|Bachata|Merengue|Quickstep|Paso doble|Mambo|Electric slide|Irish step dance=riverdance/irish dance|Belly dance|Krumping|Voguing=vogue|Can-can=cancan|Limbo|Haka|Cumbia',
      d: 'Bharatanatyam|Kathak|Capoeira|Morris dance|Tarantella|Hora|Kolo|Sirtaki|Zouk|Kizomba|Forró=forro|Bolero|Polonaise|Mazurka|Gavotte|Minuet|Schuhplattler|Jota',
      k: 'Gumboot dance' }),
    prompt('b4p6', 'Name a kitchen appliance', {
      p: 'Microwave|Toaster|Oven|Refrigerator=fridge|Blender',
      s: 'Dishwasher|Stove|Coffee maker|Air fryer|Toaster oven|Stand mixer=mixer|Electric kettle=kettle|Freezer|Slow cooker=crock pot',
      r: 'Food processor|Rice cooker|Pressure cooker=instant pot|Waffle maker=waffle iron|Juicer|Espresso machine|Garbage disposal|Range hood|Bread maker|Hand mixer|Immersion blender|Popcorn maker|Ice maker|Panini press|Deep fryer|Griddle',
      d: 'Sous vide=immersion circulator|Food dehydrator=dehydrator|Yogurt maker|Soda maker=sodastream|Pasta maker|Vacuum sealer|Ice cream maker|Warming drawer|Trash compactor|Chafing dish|Samovar',
      k: 'Salamander' }),
    prompt('b4p7', 'Name a creature from myth or folklore', {
      p: 'Dragon|Unicorn|Mermaid|Phoenix',
      s: 'Vampire|Werewolf|Griffin=gryphon|Pegasus|Centaur|Minotaur|Medusa|Fairy|Bigfoot=sasquatch|Troll|Goblin|Cyclops|Yeti|Loch Ness Monster=nessie|Kraken|Elf|Siren',
      r: 'Hydra|Cerberus|Chimera|Basilisk|Banshee|Sphinx|Gorgon|Leprechaun|Satyr|Golem|Wendigo|Chupacabra|Kitsune|Harpy|Manticore|Nymph|Ogre|Gnome|Pixie|Dryad|Thunderbird|Kelpie|Djinn=genie/jinn|Valkyrie|Selkie|Mothman|Jackalope',
      d: 'Wyvern|Cockatrice|Hippogriff|Kappa|Tengu|Bunyip|Qilin=kirin|Baku|Lamia|Ammit|Simurgh|Jörmungandr=jormungandr|Fenrir|Sleipnir|Tarasque|Tanuki|Rakshasa|Naga|Garuda|Taniwha|Draugr|Kumiho',
      k: 'Nuckelavee' }),
  ],
  [
    prompt('b5p1', 'Name a color', {
      p: 'Red|Blue|Green|Yellow|Purple|Orange', s: 'Pink|Black|White|Brown|Gray=grey',
      r: 'Teal|Magenta|Turquoise|Maroon|Navy=navy blue|Beige|Lavender|Indigo|Violet|Cyan|Gold|Silver|Crimson|Burgundy|Olive|Coral|Tan|Peach|Mint|Scarlet|Ivory',
      d: 'Chartreuse|Vermilion|Cerulean|Ochre|Mauve|Puce|Taupe|Periwinkle|Aquamarine|Fuchsia|Sienna|Umber|Celadon|Cobalt|Mustard|Cochineal|Viridian|Wenge|Eggplant',
      k: 'Gamboge' }),
    prompt('b5p2', 'Name a fruit that grows on trees', {
      p: 'Apple|Orange|Peach|Pear|Cherry', t: 'Banana', s: 'Lemon|Lime|Mango|Plum|Coconut|Avocado|Grapefruit|Apricot',
      r: 'Fig|Pomegranate|Olive|Persimmon|Papaya|Nectarine|Kumquat|Guava|Jackfruit|Durian|Lychee|Date|Breadfruit|Tangerine|Clementine|Starfruit=carambola',
      d: 'Quince|Loquat|Medlar|Mangosteen|Sapodilla|Cherimoya|Pawpaw|Soursop|Tamarind|Ackee|Marula|Jujube|Longan|Rambutan',
      k: 'Jabuticaba' }),
    prompt('b5p3', 'Name a famous inventor', {
      p: 'Thomas Edison=edison|Alexander Graham Bell=graham bell|Benjamin Franklin=ben franklin|Wright brothers=orville wright/wilbur wright',
      s: 'Nikola Tesla=tesla|Henry Ford|Steve Jobs|Leonardo da Vinci=da vinci|Johannes Gutenberg=gutenberg|James Watt|Eli Whitney',
      r: 'Samuel Morse=morse|George Westinghouse|Guglielmo Marconi=marconi|Alfred Nobel|Louis Braille|Tim Berners-Lee|Hedy Lamarr|Charles Babbage|Rudolf Diesel|Karl Benz|Garrett Morgan|Philo Farnsworth|Elisha Otis|George Eastman|Willis Carrier|Archimedes',
      d: 'Nikolaus Otto|Granville Woods|Joseph Swan|Margaret Knight|Lewis Latimer|Hero of Alexandria|Al-Jazari=al jazari|Cai Lun|Josephine Cochrane|Mary Anderson|Charles Goodyear|Isaac Singer|Elias Howe|Ismail al-Jazari',
      k: 'Bi Sheng' }),
    prompt('b5p4', 'Name a river in the United States', {
      p: 'Mississippi|Missouri|Colorado|Hudson', s: 'Ohio|Rio Grande|Columbia|Snake|Potomac|Delaware|Arkansas|Tennessee|Chicago River=chicago',
      r: 'Susquehanna|Yukon|Red River=red|Platte|Sacramento|Chattahoochee|Savannah|James|Connecticut|Allegheny|Monongahela|Wabash|Illinois|Des Plaines|Fox|Kankakee|Brazos|Gila|Yellowstone|Shenandoah|Merrimack|Mohawk|Rock River',
      d: 'Ouachita|Atchafalaya|Pecos|Kuskokwim|Willamette|Klamath|Apalachicola|Suwannee|Pee Dee|Neosho|Cuyahoga|Kalamazoo|Maumee|Big Sioux|Rappahannock|Sangamon|Kaskaskia|Embarras',
      k: 'Tombigbee' }),
    prompt('b5p5', 'Name a Greek god or goddess', {
      p: 'Zeus|Poseidon|Hades|Athena', s: 'Apollo|Aphrodite|Ares|Hermes|Hera|Artemis',
      r: 'Demeter|Dionysus|Hephaestus|Hestia|Persephone|Eros|Nike|Gaia|Kronos=cronus|Helios|Selene|Eos|Pan|Hecate|Nemesis|Atlas|Prometheus',
      d: 'Iris|Hebe|Tyche|Morpheus|Hypnos|Thanatos|Nyx|Erebus|Eris|Asclepius|Hygieia|Aeolus|Boreas|Triton|Proteus|Themis|Mnemosyne|Rhea|Oceanus|Tethys|Hyperion|Hemera',
      k: 'Ananke' }),
    prompt('b5p6', 'Name a type of pasta', {
      p: 'Spaghetti|Macaroni|Penne|Lasagna=lasagne', s: 'Fettuccine|Ravioli|Rigatoni|Linguine|Tortellini|Farfalle=bow tie/bowtie|Rotini|Angel hair=capellini|Ziti|Shells=conchiglie',
      r: 'Orzo|Gnocchi|Orecchiette|Fusilli|Pappardelle|Bucatini|Cannelloni|Manicotti|Ditalini|Tagliatelle|Gemelli|Cavatappi|Campanelle|Radiatori|Vermicelli|Stelline|Tortelloni',
      d: 'Paccheri|Strozzapreti|Casarecce|Trofie|Cavatelli|Agnolotti|Mafaldine|Pici|Fregola|Garganelli|Anelli|Lumache|Rotelle=wagon wheels|Bigoli|Malloreddus|Corzetti|Lorighittas',
      k: 'Su filindeu' }),
    prompt('b5p7', 'Name something you would see at a zoo', {
      p: 'Lion|Elephant|Giraffe|Monkey|Tiger|Zebra', s: 'Penguin|Bear|Gorilla|Hippo=hippopotamus|Flamingo|Kangaroo|Panda|Snake|Rhino=rhinoceros',
      r: 'Sloth|Koala|Meerkat|Lemur|Otter|Orangutan|Chimpanzee|Polar bear|Red panda|Komodo dragon|Peacock|Cheetah|Camel|Alligator|Seal|Petting zoo|Zookeeper|Gift shop|Reptile house|Aquarium',
      d: 'Okapi|Tapir|Capybara|Binturong|Fossa|Aardvark|Gharial|Tamarin|Cassowary|Gerenuk|Bongo|Takin|Pangolin|Saiga|Echidna|Markhor',
      k: 'Babirusa' }),
  ],
  [
    prompt('b6p1', 'Name a famous composer', {
      p: 'Mozart=wolfgang amadeus mozart|Beethoven=ludwig van beethoven|Bach=johann sebastian bach', s: 'Chopin|Tchaikovsky|Vivaldi|Handel|Haydn|Brahms|John Williams',
      r: 'Debussy|Schubert|Wagner|Verdi|Puccini|Liszt|Mendelssohn|Rachmaninoff|Stravinsky|Dvořák=dvorak|Mahler|Johann Strauss=strauss|Grieg|Ravel|Prokofiev|Gershwin|Copland|Hans Zimmer|Holst|Elgar|Satie|Saint-Saëns=saint saens|Bernstein|Philip Glass|Shostakovich|Schumann',
      d: 'Scriabin|Messiaen|Bartók=bartok|Sibelius|Janáček=janacek|Hildegard von Bingen|Monteverdi|Purcell|Telemann|Scarlatti|Rameau|Lully|Berlioz|Bruckner|Fauré=faure|Poulenc|Ligeti|Arvo Pärt=arvo part|Gesualdo|Clara Schumann|Fanny Mendelssohn|Mussorgsky|Rimsky-Korsakov|Borodin|Smetana',
      k: 'Conlon Nancarrow=nancarrow' }),
    prompt('b6p2', 'Name a vegetable that grows underground', {
      p: 'Potato|Carrot|Onion', s: 'Garlic|Radish|Beet=beets/beetroot|Sweet potato|Turnip|Ginger',
      r: 'Parsnip|Yam|Rutabaga=swede|Cassava=yuca|Taro|Jicama|Shallot|Horseradish|Celeriac|Jerusalem artichoke=sunchoke|Daikon|Burdock|Water chestnut|Turmeric|Lotus root',
      d: 'Salsify|Oca|Yacón=yacon|Ulluco|Skirret|Arracacha|Chinese artichoke=crosne|Galangal|Konjac|Arrowroot|Tiger nut',
      k: 'Mashua' }),
    prompt('b6p3', 'Name a US president', {
      p: 'George Washington=washington|Abraham Lincoln=lincoln|Barack Obama=obama|Donald Trump=trump|Joe Biden=biden',
      s: 'John F. Kennedy=jfk/kennedy|Thomas Jefferson=jefferson|Franklin D. Roosevelt=fdr/franklin roosevelt|Theodore Roosevelt=teddy roosevelt|Ronald Reagan=reagan|George W. Bush|Bill Clinton=clinton|Jimmy Carter=carter|Richard Nixon=nixon',
      r: 'John Adams|James Madison=madison|Andrew Jackson|Ulysses S. Grant=grant|Dwight D. Eisenhower=eisenhower|Harry S. Truman=truman|Lyndon B. Johnson=lbj|George H. W. Bush|Gerald Ford|Woodrow Wilson|James Monroe=monroe|John Quincy Adams|Herbert Hoover=hoover|Calvin Coolidge=coolidge|William Howard Taft=taft|William McKinley=mckinley|James K. Polk=polk|Grover Cleveland=cleveland',
      d: 'Martin Van Buren=van buren|William Henry Harrison|John Tyler=tyler|Zachary Taylor|Millard Fillmore=fillmore|Franklin Pierce=pierce|James Buchanan=buchanan|Andrew Johnson|Rutherford B. Hayes=hayes|James A. Garfield=garfield|Benjamin Harrison|Warren G. Harding=harding',
      k: 'Chester A. Arthur=chester arthur' }),
    prompt('b6p4', 'Name a gemstone', {
      p: 'Diamond|Ruby|Emerald|Sapphire', s: 'Amethyst|Pearl|Topaz|Opal|Jade|Garnet|Turquoise',
      r: 'Aquamarine|Onyx|Peridot|Tanzanite|Citrine|Moonstone|Lapis lazuli=lapis|Tourmaline|Amber|Jasper|Obsidian|Quartz|Rose quartz|Agate|Zircon|Spinel|Malachite|Coral',
      d: 'Alexandrite|Morganite|Kunzite|Tsavorite|Iolite|Labradorite|Chrysoberyl|Sunstone|Larimar|Sphene|Benitoite|Painite|Taaffeite|Musgravite|Jadeite|Chalcedony|Carnelian|Bloodstone|Rhodochrosite|Red beryl',
      k: 'Grandidierite' }),
    prompt('b6p5', 'Name a sport in the Winter Olympics', {
      p: 'Ice hockey=hockey|Figure skating|Skiing=alpine skiing|Snowboarding', s: 'Speed skating|Bobsled=bobsleigh|Curling|Ski jumping|Luge',
      r: 'Biathlon|Skeleton|Cross-country skiing=cross country skiing|Short track=short track speed skating|Freestyle skiing|Nordic combined|Moguls|Halfpipe|Slalom|Downhill|Super-G|Giant slalom|Aerials|Ski cross|Slopestyle|Big air|Snowboard cross',
      d: 'Ski mountaineering|Monobob|Team pursuit|Mass start|Ice dance|Pairs skating|Parallel giant slalom|Bandy',
      k: 'Skijoring' }),
    prompt('b6p6', 'Name a famous bridge', {
      p: 'Golden Gate Bridge=golden gate|Brooklyn Bridge|London Bridge|Tower Bridge',
      s: 'Sydney Harbour Bridge=sydney harbor bridge|Ponte Vecchio|Rialto Bridge|Bay Bridge|Mackinac Bridge|Verrazzano-Narrows Bridge=verrazzano bridge|George Washington Bridge|Bridge of Sighs',
      r: 'Millau Viaduct|Charles Bridge|Akashi Kaikyō Bridge=akashi kaikyo bridge|Øresund Bridge=oresund bridge|Pont du Gard|Pont Neuf|Chesapeake Bay Bridge|Seven Mile Bridge|Sunshine Skyway Bridge|Royal Gorge Bridge|New River Gorge Bridge|Confederation Bridge|Manhattan Bridge|Williamsburg Bridge|Forth Bridge|Stari Most=mostar bridge|Lake Pontchartrain Causeway|Hangzhou Bay Bridge',
      d: 'Si-o-se-pol|Khaju Bridge|Puente Nuevo|Iron Bridge|Capilano Suspension Bridge|Rakotzbrücke=rakotzbrucke/devils bridge|Marienbrücke=marienbrucke|Gateshead Millennium Bridge|Helix Bridge|Banpo Bridge|Kintai Bridge|Puente de la Mujer|Danyang–Kunshan Grand Bridge=danyang kunshan grand bridge',
      k: 'Q\'eswachaka=qeswachaka' }),
    prompt('b6p7', 'Name a type of bread', {
      p: 'White bread|Sourdough|Bagel|Baguette|Wheat bread=whole wheat', s: 'Rye|Croissant|Pita|Naan|Ciabatta|Brioche|Cornbread|Tortilla|Garlic bread|Banana bread|Biscuit',
      r: 'Focaccia|Challah|Pumpernickel|English muffin|Multigrain|Flatbread|Pretzel|Roti|Chapati|Dinner roll|Soda bread|Babka|Matzo|Lavash|Pan dulce|Monkey bread|Hawaiian bread|Brown bread|Bao',
      d: 'Injera|Paratha|Bammy|Pandesal=pan de sal|Lefse|Fougasse|Stollen|Arepa|Khachapuri|Simit|Barbari|Taboon|Pane carasau|Kulich|Pão de queijo=pao de queijo',
      k: 'Sangak' }),
  ],
  [
    prompt('b7p1', 'Name a social media or messaging app', {
      p: 'Instagram|TikTok|Snapchat|Facebook|YouTube', s: 'Twitter=x|WhatsApp|Discord|Reddit|Pinterest|LinkedIn|iMessage',
      r: 'Telegram|Signal|Threads|BeReal|Messenger|Tumblr|Twitch|WeChat|Bluesky|GroupMe|Line|Kik|Vine|Clubhouse|Mastodon',
      d: 'Myspace|Google+=google plus|Friendster|Orkut|Yik Yak|Periscope|Hi5|Path|Ello|Xanga|LiveJournal|Weibo|VK|KakaoTalk|Viber|Skype',
      k: 'Bebo' }),
    prompt('b7p2', 'Name a citrus fruit', {
      p: 'Orange|Lemon|Lime|Grapefruit', s: 'Tangerine|Clementine|Mandarin|Blood orange|Kumquat',
      r: 'Pomelo|Key lime|Meyer lemon|Yuzu|Satsuma|Tangelo|Citron|Bergamot|Ugli fruit|Navel orange|Cara cara',
      d: 'Calamansi|Sudachi|Makrut lime=kaffir lime|Finger lime|Buddha\'s hand=buddhas hand|Sweet lime=mosambi|Dekopon=sumo citrus|Kabosu|Chinotto|Etrog|Minneola',
      k: 'Rangpur' }),
    prompt('b7p3', 'Name a capital city in Asia', {
      p: 'Tokyo|Beijing|Seoul|New Delhi=delhi', s: 'Bangkok|Manila|Jakarta|Hanoi|Singapore|Kabul|Islamabad|Tehran|Baghdad',
      r: 'Kuala Lumpur|Dhaka|Kathmandu|Riyadh|Doha|Abu Dhabi|Muscat|Amman|Damascus|Beirut|Ulaanbaatar|Phnom Penh|Vientiane|Colombo|Pyongyang|Tashkent|Astana|Kuwait City|Ankara',
      d: 'Naypyidaw=naypyitaw|Thimphu|Dushanbe|Bishkek|Ashgabat|Malé=male|Dili|Bandar Seri Begawan|Manama|Sana\'a=sanaa|Baku|Yerevan|Tbilisi',
      k: 'Sri Jayawardenepura Kotte=kotte' }),
    prompt('b7p4', 'Name a word that means "happy"', {
      p: 'Glad|Joyful|Cheerful|Excited', s: 'Content|Delighted|Pleased|Thrilled|Ecstatic|Jolly|Merry|Elated',
      r: 'Overjoyed|Blissful|Jubilant|Euphoric|Upbeat|Chipper|Gleeful|Sunny|Radiant|Exuberant|Satisfied|Carefree|Bubbly|Giddy',
      d: 'Rapturous|Exultant|Buoyant|Blithe|Jocund|Felicitous|Mirthful|Sanguine|Beatific|Chuffed|Stoked|Tickled pink|Over the moon|On cloud nine',
      k: 'Gruntled' }),
    prompt('b7p5', 'Name a famous mountain', {
      p: 'Mount Everest=everest|Mount Kilimanjaro=kilimanjaro|Mount Fuji=fuji',
      s: 'K2|Mount Rushmore|Matterhorn|Mount Rainier|Denali=mount mckinley|Mont Blanc|Mount Olympus|Mount St. Helens=mount saint helens',
      r: 'Aconcagua|Mount Kenya|Mount Elbrus=elbrus|Kangchenjunga|Annapurna|Pikes Peak|Mount Whitney|Mount Hood|Mount Shasta|Mount Vesuvius=vesuvius|Mount Etna=etna|Table Mountain|Ben Nevis|Mount Sinai|Mount Ararat|Mount Kosciuszko|Aoraki=mount cook|Half Dome|El Capitan|Mount Washington|Grand Teton|Longs Peak|Eiger|Nanga Parbat|Lhotse|Makalu',
      d: 'Vinson Massif=mount vinson|Puncak Jaya=carstensz pyramid|Chimborazo|Ojos del Salado|Mauna Kea|Mount Erebus|Huascarán=huascaran|Cotopaxi|Popocatépetl=popocatepetl|Pico de Orizaba|Mount Logan|Gasherbrum|Dhaulagiri|Cho Oyu|Manaslu|Shishapangma|Mount Kinabalu|Mount Roraima|Fitz Roy|Cerro Torre|Mount Saint Elias|Mount Stanley',
      k: 'Gangkhar Puensum' }),
    prompt('b7p6', 'Name a superhero', {
      p: 'Superman|Batman|Spider-Man=spiderman|Iron Man|Wonder Woman', s: 'Captain America|Hulk|Thor|Black Panther|The Flash=flash|Wolverine|Aquaman|Black Widow|Deadpool|Green Lantern',
      r: 'Doctor Strange|Ant-Man|Hawkeye|Captain Marvel|Cyborg|Daredevil|Storm|Cyclops|Green Arrow|Scarlet Witch|Vision|Falcon|Robin|Batgirl|Supergirl|Shazam|Silver Surfer|Ms. Marvel|Star-Lord|Groot|Nightwing|Moon Knight|Punisher|Blue Beetle|Wasp|Black Canary|Static Shock',
      d: 'Squirrel Girl|Booster Gold|Martian Manhunter|Plastic Man|Hawkgirl|Nova|Quicksilver|Firestorm|The Atom|Swamp Thing|Iron Fist|Luke Cage|Jessica Jones|Elongated Man|Mister Terrific|Zatanna|Doctor Fate|Dazzler|Nightcrawler|Colossus|Beast',
      k: 'Matter-Eater Lad' }),
    prompt('b7p7', 'Name a holiday celebrated in the US', {
      p: 'Christmas|Thanksgiving|Halloween|Easter|Fourth of July=independence day/july 4th|New Year\'s Day=new years', s: 'Valentine\'s Day=valentines day|Memorial Day|Labor Day|Martin Luther King Jr. Day=mlk day|St. Patrick\'s Day=saint patricks day|Mother\'s Day|Father\'s Day|Hanukkah|Presidents\' Day=presidents day',
      r: 'Veterans Day|Juneteenth|Columbus Day|Indigenous Peoples\' Day|Kwanzaa|Groundhog Day|Earth Day|Cinco de Mayo|Passover|Diwali|Eid|April Fools\' Day=april fools|Mardi Gras|Flag Day|Arbor Day|Lunar New Year=chinese new year|Rosh Hashanah|Yom Kippur',
      d: 'Patriots\' Day|Casimir Pulaski Day=pulaski day|Kamehameha Day|Pioneer Day|Evacuation Day|Emancipation Day|Lei Day|Festivus|Leif Erikson Day|Pi Day|Sweetest Day',
      k: 'Seward\'s Day=sewards day' }),
  ],
  [
    prompt('b8p1', 'Name a summer Olympic sport', {
      p: 'Swimming|Gymnastics|Track and field=athletics/track|Basketball|Soccer=football', s: 'Volleyball|Diving|Tennis|Boxing|Wrestling|Cycling|Rowing|Fencing|Archery|Weightlifting',
      r: 'Water polo|Equestrian|Judo|Taekwondo|Sailing|Canoeing=kayaking|Triathlon|Badminton|Table tennis=ping pong|Handball|Field hockey|Shooting|Modern pentathlon|Skateboarding|Surfing|Sport climbing|Golf|Rugby sevens|Beach volleyball|Breaking',
      d: 'Trampoline|Artistic swimming=synchronized swimming|Rhythmic gymnastics|BMX|Keirin|Steeplechase|Decathlon|Heptathlon|Dressage|Greco-Roman wrestling|Race walking|Marathon swimming|Canoe slalom|3x3 basketball',
      k: 'Tug of war' }),
    prompt('b8p2', 'Name a type of cloud', {
      p: 'Cumulus|Cirrus|Stratus', s: 'Cumulonimbus|Nimbus|Storm cloud|Thundercloud|Rain cloud',
      r: 'Altocumulus|Altostratus|Cirrostratus|Cirrocumulus|Nimbostratus|Stratocumulus|Fog|Mammatus|Lenticular|Contrail|Funnel cloud|Wall cloud|Shelf cloud|Anvil',
      d: 'Noctilucent|Kelvin-Helmholtz|Asperitas|Pileus|Arcus|Roll cloud|Fallstreak hole=hole punch cloud|Nacreous|Pyrocumulus|Virga|Undulatus|Castellanus|Fractus|Velum',
      k: 'Morning Glory=morning glory cloud' }),
    prompt('b8p3', 'Name a famous ship', {
      p: 'Titanic|Mayflower', s: 'Santa Maria|Queen Mary|USS Constitution=old ironsides|Black Pearl|USS Arizona|Bismarck|Lusitania|Niña=nina|Pinta|Noah\'s Ark=noahs ark',
      r: 'HMS Beagle=beagle|Endurance|Cutty Sark|USS Enterprise|Queen Elizabeth 2=qe2|Edmund Fitzgerald|Mary Rose|HMS Victory|Vasa|Yamato|Golden Hind|Endeavour|HMS Bounty=bounty|Andrea Doria|Exxon Valdez|Carpathia|USS Monitor|Hunley|Mary Celeste|Kon-Tiki|Calypso|Argo|Flying Dutchman|Nautilus',
      d: 'Fram|Batavia|Essex|Amistad|HMS Erebus|HMS Terror|Great Eastern|SS Great Britain|Pequod|Lancastria|Wilhelm Gustloff|Sultana|Kronan|HMS Dreadnought|Potemkin|Turtle',
      k: 'SS Eastland=eastland' }),
    prompt('b8p4', 'Name an emotion', {
      p: 'Happiness=happy|Sadness=sad|Anger=angry|Love|Fear=scared', s: 'Joy|Excitement|Jealousy|Surprise|Disgust|Anxiety|Embarrassment|Boredom|Nervousness=nervous',
      r: 'Guilt|Shame|Pride|Envy|Gratitude|Loneliness|Hope|Frustration|Nostalgia|Contempt|Awe|Relief|Regret|Confusion|Calm|Empathy|Grief|Rage|Contentment|Euphoria',
      d: 'Schadenfreude|Ennui|Melancholy|Wistfulness|Saudade|Hiraeth|Sonder|Weltschmerz|Ambivalence|Apprehension|Elation|Chagrin|Indignation|Rapture|Compersion|Fernweh',
      k: 'Torschlusspanik' }),
    prompt('b8p5', 'Name a famous castle', {
      p: 'Neuschwanstein|Windsor Castle', t: 'Buckingham Palace', s: 'Edinburgh Castle|Bran Castle=draculas castle|Tower of London|Château de Chambord=chambord|Himeji Castle|Cinderella Castle',
      r: 'Prague Castle|Mont Saint-Michel|Alhambra|Warwick Castle|Leeds Castle|Hohenzollern Castle|Balmoral Castle|Blarney Castle|Conwy Castle|Caernarfon Castle|Eilean Donan|Bodiam Castle|Osaka Castle|Matsumoto Castle|Malbork Castle|Kronborg|Château Frontenac=chateau frontenac|Hearst Castle|Castillo de San Marcos|Peleș Castle=peles castle|Dover Castle|Alnwick Castle|Carcassonne',
      d: 'Krak des Chevaliers|Castel del Monte|Château de Chenonceau=chenonceau|Corvin Castle=hunyad castle|Spiš Castle=spis castle|Trakai Castle|Burghausen Castle|Eltz Castle|Bojnice Castle|Château de Pierrefonds=pierrefonds|Castle Howard|Urquhart Castle|Dunnottar Castle|Alcázar of Segovia=alcazar of segovia|Coca Castle|Rumeli Hisarı=rumeli hisari',
      k: 'Predjama Castle' }),
    prompt('b8p6', 'Name a kind of nut', {
      p: 'Peanut|Almond|Cashew|Walnut|Pecan', s: 'Pistachio|Hazelnut=filbert|Macadamia|Brazil nut|Coconut|Chestnut|Pine nut',
      r: 'Acorn|Hickory nut|Beechnut|Butternut|Candlenut|Kola nut|Betel nut|Tiger nut|Pili nut|Marcona almond|Black walnut|Ginkgo nut',
      d: 'Baru nut|Sacha inchi|Shea nut|Bunya nut|Breadnut|Kukui nut|Heartnut|Chilean hazelnut',
      k: 'Mongongo' }),
    prompt('b8p7', 'Name a moon in our solar system', {
      p: 'Titan|Europa|Io', t: 'The Moon=moon/luna', s: 'Ganymede|Callisto|Phobos|Deimos|Triton|Enceladus',
      r: 'Charon|Titania|Oberon|Miranda|Ariel|Umbriel|Mimas|Rhea|Iapetus|Dione|Tethys|Hyperion|Phoebe|Nereid|Proteus|Amalthea',
      d: 'Himalia|Metis|Adrastea|Thebe|Pandora|Prometheus|Janus|Epimetheus|Atlas|Pan|Daphnis|Puck|Larissa|Nix|Hydra|Kerberos|Styx|Hi\'iaka=hiiaka|Namaka',
      k: 'Dysnomia' }),
  ],
  [
    prompt('b9p1', 'Name a fast food chain', {
      p: 'McDonald\'s=mcdonalds|Burger King|Wendy\'s=wendys|Taco Bell|KFC|Subway|Chick-fil-A', s: 'Chipotle|Popeyes|Domino\'s=dominos|Pizza Hut|Arby\'s=arbys|Sonic|Five Guys|In-N-Out|Panda Express|Jack in the Box|Dairy Queen|Dunkin\'=dunkin donuts',
      r: 'Culver\'s=culvers|Whataburger|Shake Shack|Raising Cane\'s=raising canes|Wingstop|Del Taco|Carl\'s Jr.|Hardee\'s|White Castle|Jimmy John\'s|Jersey Mike\'s|Panera|Qdoba|Zaxby\'s|Bojangles|Checkers=rallys|Long John Silver\'s|Little Caesars|Papa John\'s|Steak \'n Shake=steak n shake|Portillo\'s=portillos|Tim Hortons',
      d: 'Krystal|Church\'s Chicken|El Pollo Loco|Taco John\'s|A&W|Freddy\'s|Cook Out|Smashburger|Wienerschnitzel|Roy Rogers|Nathan\'s|Blimpie|Quiznos|Sbarro|Captain D\'s|Fatburger|Wahlburgers',
      k: 'Burger Chef' }),
    prompt('b9p2', 'Name something that has wheels', {
      p: 'Car|Bike=bicycle|Skateboard|Bus|Truck', s: 'Scooter|Train|Wagon|Wheelchair|Shopping cart=grocery cart|Motorcycle|Roller skates|Stroller|Tricycle',
      r: 'Wheelbarrow|Suitcase|Office chair|Tractor|Airplane|Lawn mower|Dolly|Golf cart|Go-kart|Unicycle|Segway|Hoverboard|Rollerblades|Forklift|Monster truck|Pizza cutter|Mars rover|Hot Wheels',
      d: 'Rickshaw|Chariot|Pedicab|Hansom cab|Velocipede|Gurney|Rolodex|Roulette table|Carousel|Cannon|Stagecoach|Covered wagon',
      k: 'Penny-farthing=penny farthing' }),
    prompt('b9p3', 'Name a famous author', {
      p: 'J.K. Rowling=jk rowling/rowling|Stephen King|William Shakespeare=shakespeare|Mark Twain|Dr. Seuss', s: 'Charles Dickens=dickens|Jane Austen|Ernest Hemingway=hemingway|Edgar Allan Poe=poe|J.R.R. Tolkien=tolkien|George Orwell=orwell|Rick Riordan|Roald Dahl|Agatha Christie|Harper Lee|F. Scott Fitzgerald=fitzgerald',
      r: 'Leo Tolstoy=tolstoy|Toni Morrison|Maya Angelou|John Steinbeck=steinbeck|Virginia Woolf|Kurt Vonnegut|C.S. Lewis|Ray Bradbury|Emily Dickinson|Mary Shelley|Oscar Wilde|Fyodor Dostoevsky=dostoevsky|Gabriel García Márquez=gabriel garcia marquez|Suzanne Collins|Neil Gaiman|Margaret Atwood|J.D. Salinger|Homer|Victor Hugo|Jules Verne|Lewis Carroll|Herman Melville|Louisa May Alcott|Judy Blume|Dan Brown|John Green|James Patterson|Haruki Murakami|Franz Kafka=kafka|Charlotte Brontë|Emily Brontë',
      d: 'Italo Calvino|Jorge Luis Borges=borges|Ursula K. Le Guin|Octavia Butler|Clarice Lispector|Chinua Achebe|Zora Neale Hurston|Thomas Pynchon|Vladimir Nabokov|Marcel Proust|James Joyce|Samuel Beckett|Yasunari Kawabata|Naguib Mahfouz|Kazuo Ishiguro|Shirley Jackson|Flannery O\'Connor|Cormac McCarthy|Anton Chekhov|Nikolai Gogol|Mikhail Bulgakov|Rabindranath Tagore|R.K. Narayan|Machado de Assis',
      k: 'Witold Gombrowicz=gombrowicz' }),
    prompt('b9p4', 'Name a breed of cat', {
      p: 'Persian|Siamese|Maine Coon|Sphynx', t: 'Tabby', s: 'Ragdoll|Bengal|British Shorthair|Scottish Fold|Russian Blue',
      r: 'Abyssinian|Birman|Burmese|Himalayan|Exotic Shorthair|Devon Rex|Cornish Rex|Norwegian Forest Cat|Siberian|American Shorthair|Savannah|Oriental Shorthair|Manx|Bombay|Ragamuffin|Turkish Angora|Munchkin|Tonkinese',
      d: 'Turkish Van|Egyptian Mau|Chartreux|Korat|Ocicat|Selkirk Rex|LaPerm|Singapura|Havana Brown|Somali|Balinese|Toyger|Pixie-bob|American Curl|Japanese Bobtail|Nebelung|Lykoi|Peterbald|Khao Manee|Sokoke',
      k: 'Kurilian Bobtail' }),
    prompt('b9p5', 'Name a unit of measurement', {
      p: 'Inch|Foot|Mile|Meter|Pound|Gallon', s: 'Centimeter|Kilometer|Kilogram|Gram|Liter|Ounce|Yard|Ton|Cup|Second|Minute|Hour|Degree',
      r: 'Millimeter|Pint|Quart|Teaspoon|Tablespoon|Acre|Hectare|Watt|Volt|Ampere=amp|Joule|Newton|Calorie|Kelvin|Celsius|Fahrenheit|Hertz|Byte|Light-year=light year|Knot|Fathom|Furlong|Pascal|Ohm|Mole|Decibel|Horsepower',
      d: 'Candela|Coulomb|Farad|Henry|Tesla|Weber|Siemens|Becquerel|Gray|Sievert|Lumen|Lux|Parsec|Angstrom|Astronomical unit|Rod|Chain|League|Hand|Stone|Carat|Grain|Dram|Hogshead|Barrel|Bushel|Peck|Smoot|Jiffy',
      k: 'Firkin' }),
    prompt('b9p6', 'Name a landmark in Chicago', {
      p: 'Willis Tower=sears tower|The Bean=cloud gate/bean|Navy Pier|Wrigley Field', s: 'Millennium Park|Soldier Field|Buckingham Fountain|Lincoln Park Zoo|Art Institute=art institute of chicago|Shedd Aquarium|Field Museum|John Hancock Center=875 north michigan|Magnificent Mile|United Center|Museum of Science and Industry',
      r: 'Adler Planetarium|Chicago Water Tower=water tower|Tribune Tower|Wrigley Building|Marina City|Chicago Riverwalk=riverwalk|Grant Park|Crown Fountain|Jay Pritzker Pavilion|Union Station|Chicago Theatre|Lincoln Park Conservatory|Garfield Park Conservatory|360 Chicago|Skydeck|Merchandise Mart|Guaranteed Rate Field|Chicago Picasso=picasso|Maggie Daley Park|Oak Street Beach|The 606|Aqua Tower|Robie House|The Rookery',
      d: 'Monadnock Building|Reliance Building|Pullman District|Graceland Cemetery|Bahá\'í House of Worship=bahai temple|Hull House|Chicago Board of Trade Building|Promontory Point|Montrose Point Bird Sanctuary|Osaka Garden|Fountain of Time|Smith Museum of Stained Glass|Elks National Memorial|Nichols Bridgeway',
      k: 'Couch Tomb' }),
    prompt('b9p7', 'Name a word with a silent letter', {
      p: 'Knife|Knee|Know|Write|Wrong|Lamb|Island', s: 'Thumb|Climb|Comb|Honest|Hour|Listen|Castle|Ghost|Wednesday|Knight|Psychology|Gnome|Sign|Answer|Half|Calf|Walk|Talk',
      r: 'Doubt|Debt|Subtle|Receipt|Salmon|Yacht|Pneumonia|Mnemonic|Rhythm|Muscle|Scissors|Aisle|Foreign|Campaign|Solemn|Autumn|Column|Hymn|Wrist|Wrench|Knock|Gnat|Plumber|Tomb|Whistle|Fasten|Often|Chalk|Folk|Could|Should|Would',
      d: 'Psalm|Pterodactyl|Tsunami|Czar|Phlegm|Paradigm|Indict|Victuals|Bourgeois|Corps|Rendezvous|Faux|Asthma|Isthmus|Mortgage|Gnu|Gnocchi|Champagne',
      k: 'Ptarmigan' }),
  ],
  [
    prompt('b10p1', 'Name a famous athlete', {
      p: 'Michael Jordan|LeBron James|Serena Williams|Tom Brady|Cristiano Ronaldo=ronaldo|Lionel Messi=messi', s: 'Usain Bolt|Michael Phelps|Simone Biles|Tiger Woods|Babe Ruth|Muhammad Ali|Kobe Bryant|Stephen Curry|Wayne Gretzky|Shohei Ohtani',
      r: 'Jackie Robinson|Jesse Owens|Pelé=pele|Roger Federer|Rafael Nadal|Novak Djokovic|Venus Williams|Caitlin Clark|Patrick Mahomes|Peyton Manning|Shaquille O\'Neal=shaq|Kevin Durant|Lewis Hamilton|Mike Tyson|Derek Jeter|Aaron Judge|Kylian Mbappé=mbappe|Neymar|Diego Maradona|Katie Ledecky|Mia Hamm|Megan Rapinoe|Lou Gehrig|Hank Aaron|Walter Payton',
      d: 'Jim Thorpe|Babe Didrikson Zaharias|Nadia Comăneci=nadia comaneci|Bill Russell|Wilt Chamberlain|Sachin Tendulkar|Eliud Kipchoge|Ayrton Senna|Billie Jean King|Martina Navratilova|Bo Jackson|Roberto Clemente|Sandy Koufax|Florence Griffith Joyner|Jackie Joyner-Kersee|Bob Beamon|Abebe Bikila|Emil Zátopek=emil zatopek|Gordie Howe|Bobby Orr|Ty Cobb',
      k: 'Paavo Nurmi' }),
    prompt('b10p2', 'Name an insect', {
      p: 'Ant|Bee|Butterfly|Fly|Mosquito|Ladybug', t: 'Spider', s: 'Beetle|Grasshopper|Cricket|Dragonfly|Moth|Cockroach=roach|Wasp|Firefly=lightning bug|Caterpillar',
      r: 'Praying mantis=mantis|Termite|Flea|Hornet|Cicada|Stick insect=walking stick|Aphid|Gnat|Earwig|Louse=lice|Silverfish|Weevil|Locust|Bumblebee|Damselfly|Katydid|Stink bug|Horsefly|Dung beetle|June bug',
      d: 'Lacewing|Mayfly|Caddisfly|Scorpionfly|Thrips|Water strider|Antlion|Assassin bug|Leafhopper|Treehopper|Bombardier beetle|Goliath beetle|Atlas moth|Hercules beetle|Botfly|Snakefly|Firebrat',
      k: 'Dobsonfly' }),
    prompt('b10p3', 'Name something that is cold', {
      p: 'Ice|Snow|Ice cream|Freezer|Refrigerator=fridge|Winter', s: 'Popsicle|Antarctica|North Pole|Iceberg|Glacier|Ice cube|Slushie|Snowman|Hail|Frost',
      r: 'Liquid nitrogen|Dry ice|Arctic|Siberia|Icicle|Igloo|Snowflake|Penguin|Ice rink|Space|Pluto|Gelato|Sorbet|Frozen yogurt|Cold shoulder|Cold feet',
      d: 'Absolute zero|Bose-Einstein condensate|Oymyakon|Vostok Station|Neptune|Uranus|Cryogenics|Permafrost|Brain freeze|Gazpacho|Vichyssoise|Cold brew|Ice hotel|Tundra',
      k: 'Boomerang Nebula' }),
    prompt('b10p4', 'Name something you find in a classroom', {
      p: 'Desk|Chair|Whiteboard|Chalkboard|Teacher|Pencil|Book', s: 'Clock|Computer|Projector|Marker|Eraser|Backpack|Notebook|Map|Globe|Flag|Scissors|Glue|Calculator|Smartboard|Trash can',
      r: 'Pencil sharpener|Bookshelf|Stapler|Tape|Bulletin board|Ruler|Crayons|Poster|Laptop|Chromebook|Window|Door|Speaker|Hand sanitizer|Tissues|Highlighter|Fire extinguisher|Calendar|Seating chart|Hall pass',
      d: 'Overhead projector|Protractor|Compass|Abacus|Periodic table|Lab goggles|Skeleton model|Pull-down screen|Lesson plan|Gradebook|Planner|Easel|Tardy slip',
      k: 'Document camera=doc cam' }),
    prompt('b10p5', 'Name a very large animal', {
      p: 'Elephant|Whale|Giraffe|Hippo=hippopotamus|Rhino=rhinoceros', s: 'Bear|Polar bear|Moose|Gorilla|Bison=buffalo|Horse|Cow|Camel|Walrus|Shark|Grizzly bear|Blue whale',
      r: 'Elk|Orca|Manatee|Crocodile|Ostrich|Yak|Water buffalo|Giant squid|Whale shark|Komodo dragon|Tiger|Lion|Anaconda|Elephant seal|Leatherback turtle|Ox|Kodiak bear|Musk ox',
      d: 'Eland|Banteng|Dugong|Sei whale|Fin whale|Sperm whale|Basking shark|Ocean sunfish|Saltwater crocodile|Colossal squid|Bowhead whale',
      k: 'Gaur' }),
    prompt('b10p6', 'Name an animal that starts with P', {
      p: 'Pig|Panda|Penguin|Parrot|Puppy', s: 'Peacock|Polar bear|Porcupine|Pelican|Panther|Python|Puma|Pigeon|Platypus|Pony|Possum=opossum|Piranha|Prairie dog|Puffin',
      r: 'Pangolin|Parakeet|Pheasant|Partridge|Poodle|Pug|Pufferfish|Porpoise|Praying mantis|Pika|Peccary|Pomeranian|Ptarmigan',
      d: 'Pronghorn|Potto|Pademelon|Pudu|Peregrine falcon|Pipistrelle|Pipit|Plover|Pollock|Pompano|Paddlefish|Pacu|Pygmy hippo|Proboscis monkey|Pine marten|Polecat',
      k: 'Potoo' }),
    prompt('b10p7', 'Name a famous painting', {
      p: 'Mona Lisa|The Starry Night=starry night|The Scream', s: 'The Last Supper|Girl with a Pearl Earring|The Persistence of Memory=melting clocks|The Birth of Venus|American Gothic|Water Lilies|The Creation of Adam|Sunflowers',
      r: 'The Night Watch|Guernica|The Great Wave off Kanagawa=the great wave|Nighthawks|The Kiss|Las Meninas|The Garden of Earthly Delights|Liberty Leading the People|Impression, Sunrise=impression sunrise|A Sunday Afternoon on the Island of La Grande Jatte=sunday on la grande jatte|Washington Crossing the Delaware|Whistler\'s Mother|The School of Athens|The Arnolfini Portrait|The Son of Man|Christina\'s World|Les Demoiselles d\'Avignon|The Hay Wain|Primavera|Café Terrace at Night=cafe terrace at night|The Potato Eaters|The Raft of the Medusa|Wanderer above the Sea of Fog',
      d: 'The Ambassadors|Saturn Devouring His Son|The Third of May 1808|Olympia|Luncheon of the Boating Party|The Fighting Temeraire|The Hunters in the Snow|Ophelia|Napoleon Crossing the Alps|The Swing|The Gleaners|The Night Café|The Dream|Black Square|Composition VIII|Broadway Boogie Woogie',
      k: 'The Ninth Wave' }),
  ],
  [
    prompt('b11p1', 'Name something you can fold', {
      p: 'Paper|Clothes=laundry|Napkin|Towel|Blanket', s: 'Map|Chair|Table|Letter|Shirt|Origami|Pants|Sheet|Your arms=arms|Umbrella|Wallet',
      r: 'Paper airplane|Pizza|Taco|Omelet|Crepe|Dumpling|Burrito|Laptop|Stroller|Tent|Futon|Flag|Fan|Envelope|Tortilla|Poker hand=cards|Sleeping bag|Fitted sheet|Egg whites|Phone',
      d: 'Calzone|Empanada|Samosa|Fortune cookie|Paper crane|Ironing board|Accordion|Bandana|Napkin swan|Croissant dough|Gyoza',
      k: 'Protein' }),
    prompt('b11p2', 'Name a reptile', {
      p: 'Snake|Lizard|Turtle|Alligator|Crocodile', s: 'Gecko|Iguana|Chameleon|Tortoise|Komodo dragon|Python|Rattlesnake|Cobra|Bearded dragon',
      r: 'Anaconda|Boa constrictor|Monitor lizard|Gila monster|Sea turtle|Caiman|Gharial|Skink|Horned lizard|Garter snake|King cobra|Black mamba|Copperhead|Cottonmouth|Box turtle|Snapping turtle|Anole|Corn snake|Ball python|Leopard gecko|Frilled lizard|Basilisk lizard|Thorny devil',
      d: 'Tuatara|Blue-tongued skink|Uromastyx|Tegu|Worm lizard|Glass lizard|Slow worm|Marine iguana|Flying dragon|Gaboon viper|Taipan|Boomslang|Sea snake|Alligator snapping turtle|Softshell turtle|Galápagos tortoise=galapagos tortoise|Aldabra tortoise|Pig-nosed turtle',
      k: 'Mata mata' }),
    prompt('b11p3', 'Name a word that rhymes with "light"', {
      p: 'Night|Bright|Right|Fight|Kite|Bite|White|Sight', s: 'Might|Tight|Flight|Write|Height|Knight|Delight|Quite|Spite|Polite|Tonight|Fright|Mite|Site|Slight|Plight',
      r: 'Dynamite|Satellite|Appetite|Termite|Recite|Excite|Invite|Ignite|Unite|Despite|Midnight|Daylight|Spotlight|Graphite|Byte|Sprite|Blight|Trite|Rewrite|Overnight|Copyright|Erudite|Kryptonite|Parasite|Stalactite|Stalagmite|Bauxite|Contrite',
      d: 'Anthracite|Malachite|Troglodyte|Neophyte|Acolyte|Proselyte|Megabyte|Gigabyte|Cellulite|Socialite|Vegemite|Marmite|Expedite|Extradite|Recondite|Smite|Wight|Bight|Eremite',
      k: 'Plebiscite' }),
    prompt('b11p4', 'Name a country in South America', {
      p: 'Brazil|Argentina|Peru|Colombia|Chile', s: 'Venezuela|Ecuador|Bolivia|Uruguay|Paraguay', t: 'French Guiana',
      d: 'Guyana', k: 'Suriname=surinam' }),
    prompt('b11p5', 'Name a famous movie director', {
      p: 'Steven Spielberg=spielberg|Christopher Nolan=nolan|Quentin Tarantino=tarantino|Martin Scorsese=scorsese', s: 'James Cameron|Alfred Hitchcock=hitchcock|George Lucas|Tim Burton|Peter Jackson|Stanley Kubrick=kubrick|Greta Gerwig|Wes Anderson|Ridley Scott|Spike Lee',
      r: 'Francis Ford Coppola|Jordan Peele|Denis Villeneuve|Guillermo del Toro|Hayao Miyazaki=miyazaki|Akira Kurosawa=kurosawa|David Fincher|Taika Waititi|Sofia Coppola|Ava DuVernay|Clint Eastwood|Ron Howard|Bong Joon-ho|Ang Lee|Kathryn Bigelow|M. Night Shyamalan|Zack Snyder|Michael Bay|J.J. Abrams|Sam Raimi|Jon Favreau|Robert Zemeckis|Orson Welles|Charlie Chaplin',
      d: 'Ingmar Bergman|Federico Fellini|Andrei Tarkovsky|Satyajit Ray|Yasujirō Ozu=yasujiro ozu|Agnès Varda=agnes varda|Jean-Luc Godard|François Truffaut=francois truffaut|Wong Kar-wai|Abbas Kiarostami|Werner Herzog|Sergei Eisenstein|Fritz Lang|Luis Buñuel=luis bunuel|David Lynch|Terrence Malick|Chantal Akerman|Michelangelo Antonioni|Jacques Tati|Apichatpong Weerasethakul|Céline Sciamma=celine sciamma',
      k: 'Béla Tarr=bela tarr' }),
    prompt('b11p6', 'Name a part of a car', {
      p: 'Tire=tires|Wheel|Engine|Steering wheel|Door|Seat', s: 'Brakes|Windshield|Trunk|Hood|Battery|Headlights|Rearview mirror=mirror|Bumper|Seatbelt|Radio|Horn|Gas tank|Windshield wipers=wipers|Transmission',
      r: 'Muffler|Exhaust|Radiator|Alternator|Spark plug|Axle|Dashboard|Glove box|Odometer|Speedometer|Airbag|Clutch|Gear shift|Fuel injector|Timing belt|Catalytic converter|Carburetor|Piston|Crankshaft|Suspension|Shock absorbers|Sunroof|License plate|Turn signal|Tailpipe|Hubcap|Spare tire|Air filter|Oil filter|Starter',
      d: 'Camshaft|Differential|Tie rod|Ball joint|Control arm|CV joint|Serpentine belt|Throttle body|Intake manifold|Head gasket|Flywheel|Strut|Sway bar|Drive shaft|Rocker panel|Fender|Quarter panel|A-pillar|Oxygen sensor|PCV valve|Distributor|Solenoid',
      k: 'Harmonic balancer' }),
    prompt('b11p7', 'Name a famous ancient Roman', {
      p: 'Julius Caesar=caesar|Augustus=octavian|Nero', s: 'Mark Antony=marc antony|Cicero|Caligula|Constantine|Marcus Aurelius|Brutus|Romulus|Remus|Spartacus',
      r: 'Hadrian|Trajan|Tiberius|Claudius|Pompey|Seneca|Ovid|Virgil|Horace|Cato|Scipio Africanus|Sulla|Crassus|Vespasian|Titus|Commodus|Diocletian|Pliny the Elder|Livy|Tacitus|Septimius Severus|Agrippa|Lucretius|Catullus',
      d: 'Cincinnatus|Gaius Marius=marius|Tiberius Gracchus=gracchus|Livia|Agrippina|Boethius|Elagabalus|Aurelian|Galba|Otho|Vitellius|Domitian|Nerva|Caracalla|Valerian|Theodosius|Romulus Augustulus|Sallust|Martial|Juvenal|Quintilian|Vitruvius|Apicius',
      k: 'Pertinax' }),
  ],
  [
    prompt('b12p1', 'Name a type of sandwich', {
      p: 'Grilled cheese|PB&J=peanut butter and jelly/pbj|BLT|Ham sandwich|Turkey sandwich|Club sandwich=club', s: 'Sub=hoagie/grinder|Cheesesteak=philly cheesesteak|Reuben|Tuna melt=tuna sandwich|Panini|Chicken sandwich|Meatball sub|Sloppy joe|Egg salad sandwich=egg salad', t: 'Hot dog',
      r: 'Cuban|Bánh mì=banh mi|French dip|Po\' boy=po boy|Muffuletta|Gyro|Italian beef|Monte Cristo|Patty melt|Lobster roll|Croque monsieur|Pulled pork|Caprese|Pastrami on rye=pastrami|Falafel|Torta',
      d: 'Chip butty|Bocadillo|Francesinha|Smørrebrød=smorrebrod|Katsu sando|Tramezzino|Vada pav|Döner kebab=doner kebab|Shawarma|Chacarero|Chivito|Hot brown|Fluffernutter|Spiedie|Beef on weck|Pimento cheese|Elvis sandwich',
      k: 'Jibarito' }),
    prompt('b12p2', 'Name a mammal that lives in water', {
      p: 'Whale|Dolphin|Seal|Otter|Walrus', s: 'Sea lion|Manatee|Beaver|Orca=killer whale|Polar bear|Hippo=hippopotamus|Platypus',
      r: 'Narwhal|Beluga|Porpoise|Dugong|Muskrat|Mink|Sea otter|River otter|Elephant seal|Leopard seal|Fur seal|Humpback whale|Blue whale|Sperm whale|Capybara',
      d: 'Vaquita|Water shrew|Desman|Hooded seal|Bearded seal|Steller sea lion|Amazon river dolphin=boto|Baiji|Ganges river dolphin|Bowhead whale|Minke whale|Pilot whale|Beaked whale|Nutria=coypu|Steller\'s sea cow',
      k: 'Yapok=water opossum' }),
    prompt('b12p3', 'Name a word that ends in "-ology"', {
      p: 'Biology|Psychology|Geology|Technology', s: 'Zoology|Ecology|Astrology|Sociology|Archaeology=archeology|Anthropology|Mythology|Theology|Apology|Meteorology|Paleontology',
      r: 'Cardiology|Dermatology|Neurology|Oncology|Radiology|Ophthalmology|Entomology|Etymology|Ornithology|Criminology|Seismology|Climatology|Hematology|Immunology|Pathology|Pharmacology|Toxicology|Volcanology|Musicology|Methodology|Terminology|Ideology|Chronology|Cosmology|Gerontology|Embryology|Histology|Virology',
      d: 'Herpetology|Ichthyology|Mycology|Myrmecology|Dendrology|Speleology|Oology|Vexillology|Campanology|Cryptozoology|Eschatology|Phrenology|Graphology|Oenology|Pomology|Malacology|Glaciology|Hydrology|Limnology|Lepidopterology|Selenology|Nephrology|Otolaryngology|Deontology|Teleology|Phenomenology',
      k: 'Tegestology' }),
    prompt('b12p4', 'Name a country in Asia', {
      p: 'China|Japan|India|South Korea=korea', s: 'Thailand|Vietnam|Philippines|Indonesia|North Korea|Pakistan|Singapore|Malaysia|Nepal|Afghanistan',
      r: 'Bangladesh|Sri Lanka|Mongolia|Cambodia|Laos|Myanmar=burma|Iran|Iraq|Saudi Arabia|Israel|Turkey=turkiye|Kazakhstan|Uzbekistan|Qatar|United Arab Emirates=uae|Kuwait|Oman|Jordan|Syria|Lebanon|Yemen|Russia',
      d: 'Bhutan|Brunei|Maldives|Tajikistan|Kyrgyzstan|Turkmenistan|Bahrain|Azerbaijan|Georgia|Armenia|Cyprus',
      k: 'Timor-Leste=east timor/timor leste' }),
    prompt('b12p5', 'Name a dinosaur', {
      p: 'Tyrannosaurus rex=t rex/trex/tyrannosaurus|Triceratops|Velociraptor=raptor|Stegosaurus|Brachiosaurus', t: 'Pterodactyl', s: 'Spinosaurus|Ankylosaurus|Diplodocus|Apatosaurus|Brontosaurus|Parasaurolophus|Allosaurus|Pachycephalosaurus',
      r: 'Iguanodon|Dilophosaurus|Gallimimus|Carnotaurus|Giganotosaurus|Argentinosaurus|Compsognathus|Deinonychus|Therizinosaurus|Utahraptor|Baryonyx|Microraptor|Oviraptor|Maiasaura|Edmontosaurus|Archaeopteryx|Protoceratops|Styracosaurus|Megalosaurus|Mosasaurus|Plesiosaurus',
      d: 'Amargasaurus|Nigersaurus|Kosmoceratops|Dracorex|Stygimoloch|Mamenchisaurus|Suchomimus|Irritator|Concavenator|Yutyrannus|Sinosauropteryx|Psittacosaurus|Pentaceratops|Euoplocephalus|Kentrosaurus|Coelophysis|Herrerasaurus|Eoraptor|Mapusaurus|Patagotitan|Dreadnoughtus|Saltasaurus|Ouranosaurus',
      k: 'Halszkaraptor' }),
    prompt('b12p6', 'Name something that buzzes', {
      p: 'Bee|Alarm clock|Phone|Mosquito|Fly', s: 'Doorbell|Buzzer|Electric razor|Wasp|Hornet|Cicada|Microwave|Timer|Fluorescent light|Hair clippers|Bumblebee',
      r: 'Power lines|Neon sign|Electric toothbrush|Drone|Hummingbird|Kazoo|Game show buzzer|Pager|Refrigerator|Transformer|Tattoo machine|Electric fence|Bug zapper',
      d: 'Theremin|Didgeridoo|Bullroarer|Jaw harp=jews harp/mouth harp|Vuvuzela|Bagpipe drone|Comb and paper',
      k: 'Mirliton' }),
    prompt('b12p7', 'Name a famous woman in science', {
      p: 'Marie Curie=curie|Jane Goodall|Rosalind Franklin', s: 'Ada Lovelace|Katherine Johnson|Rachel Carson|Sally Ride|Mae Jemison|Dian Fossey|Grace Hopper',
      r: 'Lise Meitner|Barbara McClintock|Dorothy Hodgkin|Chien-Shiung Wu|Emmy Noether|Hypatia|Vera Rubin|Henrietta Leavitt|Cecilia Payne-Gaposchkin|Jennifer Doudna|Emmanuelle Charpentier|Tu Youyou|Gertrude Elion|Rita Levi-Montalcini|Mary Anning|Caroline Herschel|Jocelyn Bell Burnell|Hedy Lamarr|Maryam Mirzakhani|Katalin Karikó=katalin kariko|Florence Nightingale|Annie Jump Cannon|Margaret Hamilton',
      d: 'Irène Joliot-Curie=irene joliot curie|Maria Goeppert Mayer|Rosalyn Yalow|Gerty Cori|Barbara Liskov|Kathleen Lonsdale|Inge Lehmann|Marie Tharp|Ruby Payne-Scott|Alice Ball|Émilie du Châtelet=emilie du chatelet|Sophie Germain|Mary Somerville|Nettie Stevens|Esther Lederberg|Asima Chatterjee|Anna Atkins',
      k: 'Janaki Ammal' }),
  ],
  [
    prompt('b13p1', 'Name something people collect', {
      p: 'Stamps|Coins|Trading cards=cards|Rocks|Sneakers=shoes', s: 'Comic books|Vinyl records=records/vinyl|Baseball cards|Pokémon cards=pokemon cards|Dolls|Action figures|Seashells|Postcards|Magnets|Books|Stuffed animals|Art',
      r: 'Snow globes|Keychains|Thimbles|Antiques|Funko Pops|LEGO sets=lego|Watches|Butterflies|Fossils|Bottle caps|Autographs|Spoons|Mugs|Pins|Matchbox cars|Model trains|Vintage cars|Plants|Video games|Perfume bottles|Teapots|Pressed pennies',
      d: 'Beer coasters|Sugar packets|Hotel soaps|Matchbooks|Pez dispensers|Ticket stubs|Netsuke|Snuff bottles|Cigar bands|Phone cards|Door knockers|Fountain pens|Meteorites|Tin toys|Paperweights|Sand',
      k: 'Airsickness bags=barf bags/sick bags' }),
    prompt('b13p2', 'Name a dessert', {
      p: 'Cake|Ice cream|Cookies|Brownies|Pie|Cupcakes', s: 'Cheesecake|Pudding|Donuts|Apple pie|Sundae|Milkshake|Tiramisu|Churros|Jell-O=jello',
      r: 'Crème brûlée=creme brulee|Cannoli|Baklava|Mochi|Flan|Macarons|Éclairs=eclairs|Panna cotta|Gelato|Tres leches|Bread pudding|Key lime pie|Pavlova|Trifle|Mousse|Cobbler|Crumble|Funnel cake|S\'mores=smores|Banana split|Gulab jamun|Rasmalai|Kulfi|Beignets|Lava cake|Red velvet cake',
      d: 'Kouign-amann|Mille-feuille|Paris-Brest|Clafoutis|Tarte Tatin|Sachertorte|Black Forest cake|Kheer|Halwa|Jalebi|Basbousa|Knafeh|Malva pudding|Sticky toffee pudding|Halo-halo|Bingsu|Dango|Taiyaki|Pastel de nata|Brigadeiro|Alfajores|Lamington|Semifreddo|Zabaglione|Cassata|Sfogliatella',
      k: 'Koeksister' }),
    prompt('b13p3', 'Name a constellation', {
      p: 'Orion', t: 'Big Dipper', s: 'Ursa Major|Ursa Minor|Cassiopeia|Scorpius=scorpio|Leo|Gemini|Taurus|Aries|Cancer|Virgo|Libra|Sagittarius|Capricornus=capricorn|Aquarius|Pisces',
      r: 'Draco|Pegasus|Andromeda|Cygnus|Lyra|Perseus|Hercules|Aquila|Canis Major|Canis Minor|Centaurus|Crux=southern cross|Cepheus|Boötes=bootes|Auriga|Lupus|Hydra|Ophiuchus|Corona Borealis|Delphinus|Phoenix',
      d: 'Camelopardalis|Monoceros|Lynx|Vulpecula|Sagitta|Sculptor|Fornax|Pyxis|Norma|Circinus|Octans|Mensa|Volans|Telescopium|Microscopium|Horologium|Reticulum|Caelum|Pictor|Equuleus|Lacerta|Leo Minor|Coma Berenices|Triangulum|Tucana|Pavo|Grus|Apus|Chamaeleon|Musca|Dorado|Columba|Lepus|Corvus|Crater|Sextans',
      k: 'Antlia' }),
    prompt('b13p4', 'Name a job where people wear a uniform', {
      p: 'Police officer=police/cop|Firefighter|Nurse|Doctor|Soldier', s: 'Chef|Pilot|Flight attendant|Mail carrier=mailman|Security guard|Waiter|Sailor|Astronaut|Referee',
      r: 'Paramedic=emt|Judge|Janitor|Mechanic|Lifeguard|Bus driver|Train conductor|Park ranger|Zookeeper|Fast food worker|Scientist|Dentist|Surgeon|Athlete|Umpire|Crossing guard|Delivery driver|Bellhop|Butler|Barista|Construction worker',
      d: 'Beefeater=yeoman warder|Swiss Guard|Royal guard=kings guard/queens guard|Mountie|Chimney sweep|Jockey|Matador|Mascot|Hazmat technician|Beekeeper|Fencer|Pharmacist|Valet|Doorman|Croupier',
      k: 'Gyoji=sumo referee' }),
    prompt('b13p5', 'Name a toy', {
      p: 'Doll|Ball|LEGO|Teddy bear|Yo-yo|Toy car', s: 'Action figure|Barbie|Hot Wheels|Slinky|Rubik\'s Cube=rubiks cube|Jump rope|Kite|Puzzle|Nerf gun|Play-Doh|Frisbee|Jack-in-the-box|Spinning top|Stuffed animal',
      r: 'Etch A Sketch|Lite-Brite|Mr. Potato Head|Tamagotchi|Furby|Beanie Babies|Hula hoop|Lincoln Logs|K\'Nex|Tinkertoys|Magna-Tiles|Fidget spinner|Pogo stick|Marbles|Silly Putty|Bop It|Easy-Bake Oven|Magic 8 Ball|View-Master|Rocking horse|Water gun|Polly Pocket|Cabbage Patch Kids|G.I. Joe|Transformers|Beyblade|Squishmallows',
      d: 'Spirograph|Kendama|Diabolo|Zoetrope|Ant farm|Sea-Monkeys|Stretch Armstrong|Weebles|Pet Rock|Lawn darts|Clackers|Gyroscope|Kaleidoscope|Erector set|Meccano|Rock \'Em Sock \'Em Robots|Shrinky Dinks|Chatter Telephone|Speak & Spell|Teddy Ruxpin|Whirligig|Cup-and-ball=bilboquet',
      k: 'Thaumatrope' }),
    prompt('b13p6', 'Name a word that contains "zz"', {
      p: 'Pizza|Buzz|Fizz|Jazz|Puzzle', s: 'Dizzy|Fuzzy|Drizzle|Sizzle|Muzzle|Nozzle|Blizzard|Grizzly|Frizz|Fizzy|Pizzazz|Jazzy|Buzzer|Snazzy',
      r: 'Mozzarella|Paparazzi|Embezzle|Guzzle|Nuzzle|Dazzle|Frazzled|Quizzes|Whizz|Schnozz|Fizzle|Grizzled|Muezzin|Piazza|Mezzanine|Intermezzo|Mezzo',
      d: 'Scuzzy|Tazza|Pizzicato|Huzzah|Bedazzle|Razzmatazz|Palazzo|Mezzaluna',
      k: 'Pozzolana' }),
    prompt('b13p7', 'Name an animal that hibernates', {
      p: 'Bear|Groundhog=woodchuck|Bat', s: 'Chipmunk|Hedgehog|Frog|Turtle|Snake|Skunk|Ladybug', t: 'Squirrel',
      r: 'Dormouse|Marmot|Ground squirrel|Box turtle|Garter snake|Bumblebee|Wood frog|Badger|Jumping mouse|Little brown bat|Hamster|Prairie dog',
      d: 'Fat-tailed dwarf lemur|Echidna|Arctic ground squirrel|Hazel dormouse|Monito del monte|Mourning cloak butterfly|Painted turtle|Alpine marmot|Brown long-eared bat|Snail',
      k: 'Common poorwill=poorwill' }),
  ],
  [
    prompt('b14p1', 'Name a kind of shoe', {
      p: 'Sneakers|Boots|Sandals|High heels=heels|Flip-flops|Slippers', s: 'Loafers|Crocs|Cleats|Flats|Running shoes|Converse|Vans|Uggs|Rain boots|Dress shoes',
      r: 'Oxfords|Moccasins|Clogs|Wedges|Stilettos|Espadrilles|Mary Janes|Platforms|Combat boots|Cowboy boots|Hiking boots|Slides|Mules|Boat shoes|Chelsea boots|Ballet flats|Timberlands|Doc Martens|Birkenstocks|Water shoes|Kitten heels|Brogues|Derby shoes|Tap shoes|Ice skates',
      d: 'Monk straps|Brothel creepers|Geta|Zori|Tabi|Jutti|Kolhapuri chappals=kolhapuris|Mojari|Huaraches|Pointe shoes|Galoshes|Wellingtons|Pattens|Sabots|Opanci|Mukluks',
      k: 'Chopines' }),
    prompt('b14p2', 'Name an instrument in an orchestra', {
      p: 'Violin|Drums|Flute|Trumpet|Piano', s: 'Cello|Clarinet|Trombone|Harp|Tuba|French horn|Viola|Oboe|Double bass=bass/upright bass|Timpani|Cymbals',
      r: 'Bassoon|Piccolo|English horn|Triangle|Xylophone|Glockenspiel|Celesta|Contrabassoon|Bass clarinet|Snare drum|Bass drum|Tubular bells=chimes|Tam-tam=gong|Marimba|Organ|Harpsichord|Tambourine|Saxophone',
      d: 'Wagner tuba|Ophicleide|Cimbasso|Heckelphone|Contrabass clarinet|Alto flute|Bass flute|E-flat clarinet|Piccolo trumpet|Flugelhorn|Crotales|Anvil|Wind machine|Thunder sheet|Ratchet|Castanets|Slapstick=whip|Sleigh bells|Cowbell|Bass trombone|Euphonium',
      k: 'Ondes Martenot' }),
    prompt('b14p3', 'Name something you can see in the sky', {
      p: 'Sun|Moon|Clouds|Stars|Birds|Airplane=plane', s: 'Rainbow|Lightning|Helicopter|Kite|Satellite|Hot air balloon|Planet|Comet|Shooting star|Rain',
      r: 'Blimp|Drone|Northern lights=aurora/aurora borealis|Meteor|Milky Way|International Space Station=iss|Jet|Contrail|Fireworks|Smoke|Constellation|Venus|Mars|Bats|Geese|Eagle|Hawk|Snow|Hail|Sunset|Thunderstorm',
      d: 'Sun dog=parhelion|Halo|Noctilucent clouds|Sprites|Ball lightning|Starlink satellites|Zodiacal light|Green flash|Moonbow|Glory|Airglow|Earthshine|Supermoon|Blood moon|Crepuscular rays|Belt of Venus|Light pillar|Fata Morgana|Murmuration',
      k: 'Gegenschein' }),
    prompt('b14p4', 'Name a word that starts with "un"', {
      p: 'Under|Uncle|Unicorn|Unhappy|Undo|Universe', s: 'Unless|Until|Unfair|Unlock|Unknown|Unusual|Unite|Unit|Uniform|Unique|Unpack|Unkind',
      r: 'Unicycle|Unanimous|Uncanny|Undermine|Undertaker|Unfathomable|Ungrateful|Unravel|Unscathed|Unwieldy|Unprecedented|Unbelievable|Unconscious|Underwater|Underground|Universal|University|Union|Unison|Unleash|Unkempt|Unfurl|Untie|Unwind|Unwrap',
      d: 'Unguent|Ungulate|Unctuous|Undulate|Unequivocal|Unflappable|Ungainly|Unimpeachable|Unrequited|Unscrupulous|Untenable|Untoward|Unwitting|Unbeknownst|Uncouth|Unremitting|Unalloyed|Unassailable|Unction',
      k: 'Unau' }),
    prompt('b14p5', 'Name a country in the Caribbean', {
      p: 'Jamaica|Cuba|Haiti|Dominican Republic|Bahamas=the bahamas', t: 'Puerto Rico', s: 'Barbados|Trinidad and Tobago=trinidad|Saint Lucia=st lucia',
      r: 'Grenada', d: 'Antigua and Barbuda=antigua|Dominica|Saint Kitts and Nevis=st kitts and nevis/st kitts',
      k: 'Saint Vincent and the Grenadines=st vincent and the grenadines/saint vincent/st vincent' }),
    prompt('b14p6', 'Name a famous duo', {
      p: 'Batman and Robin|Mario and Luigi|Tom and Jerry|Peanut butter and jelly|Salt and pepper', s: 'Sherlock Holmes and Watson=holmes and watson|SpongeBob and Patrick|Lewis and Clark|Romeo and Juliet|Bonnie and Clyde|Simon and Garfunkel|Mickey and Minnie|Thelma and Louise|Woody and Buzz|Phineas and Ferb|Timon and Pumbaa|Key and Peele|Hall and Oates|Ben and Jerry',
      r: 'Penn and Teller|Laurel and Hardy|Abbott and Costello|Sonny and Cher|Daft Punk|The White Stripes|Outkast|Wright brothers|Lennon and McCartney|Bert and Ernie|Pinky and the Brain|Rocky and Bullwinkle|Wallace and Gromit|Calvin and Hobbes|Frog and Toad|Mulder and Scully|Shaggy and Scooby',
      d: 'Gilbert and Sullivan|Rodgers and Hammerstein|Lerner and Loewe|Watson and Crick|Hewlett and Packard|Rolls and Royce|Barnum and Bailey|Nichols and May|Pierre and Marie Curie|Romulus and Remus|Castor and Pollux|Tweedledum and Tweedledee|Rosencrantz and Guildenstern|Vladimir and Estragon',
      k: 'Flanders and Swann' }),
    prompt('b14p7', 'Name a spicy food', {
      p: 'Hot sauce|Jalapeño=jalapeno|Salsa|Hot Cheetos=flamin hot cheetos|Chili|Curry', s: 'Wasabi|Sriracha|Buffalo wings=hot wings|Kimchi|Ghost pepper|Habanero|Cayenne|Red pepper flakes|Horseradish|Takis',
      r: 'Vindaloo|Kung pao chicken|Mapo tofu|Tom yum|Jambalaya|Nashville hot chicken|Harissa|Gochujang|Sambal|Chipotle|Tabasco|Carolina Reaper|Scotch bonnet|Serrano|Jerk chicken|Tteokbokki|Buldak|Peri-peri chicken=piri piri|Hot pot',
      d: 'Doro wat|Berbere|Nduja|Zhug|Sichuan peppercorn|Laziji=chongqing chicken|Aguachile|Bunny chow|Som tam|Nam prik|Larb|Pepper X|Dragon\'s breath pepper|Mala',
      k: 'Phaal' }),
  ],
];

export const BANK = [
  { key: 'bank:0', dayNumber: 'S0', source: 'OpenKrillion sample bank', prompts: DEMO.prompts },
  ...SETS.map((prompts, i) => ({ key: `bank:${i + 1}`, dayNumber: `S${i + 1}`, source: 'OpenKrillion original practice set', prompts })),
];
