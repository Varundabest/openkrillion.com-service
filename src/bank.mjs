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
    answers.push({ answer: answer.trim(), tier: TIER_KEYS[key], aliases: aliases ? aliases.split('/').map(a => a.trim()) : [] });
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
];

export const BANK = [
  { key: 'bank:0', dayNumber: 'S0', source: 'OpenKrillion sample bank', prompts: DEMO.prompts },
  ...SETS.map((prompts, i) => ({ key: `bank:${i + 1}`, dayNumber: `S${i + 1}`, source: 'OpenKrillion original practice set', prompts })),
];
