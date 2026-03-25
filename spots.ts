export interface Spot {
  id: string;
  name: string;
  category: "festival" | "heritage" | "nature" | "food" | "landmark";
  tagline: string;
  description: string;
  image: string;
  barangay?: string;
  details?: string[];
}

export const spots: Spot[] = [
  {
    id: "katubhan-festival",
    name: "Katubhan Festival",
    category: "festival",
    tagline: "A Tribute to Sugar and Faith",
    description:
      "The Katubhan Festival is a cultural and religious festival of Medellin celebrated every April 27. It gives tribute to the town's sugar industry and serves as an expression of devotion to the Santo Niño. This festival is important to the community because it highlights their history and main source of livelihood, strengthens their faith, and brings people together.",
    image: "/images/image1.jpeg",
    details: [
      "Celebrated every April 27",
      "Honors the sugar industry and the Santo Niño",
      "Promotes unity, pride, and local tourism",
      "Preserves the town's rich cultural identity",
    ],
  },
  {
    id: "mamagat-festival",
    name: "Mamagat Festival",
    category: "festival",
    tagline: "Celebrating Life at Sea",
    description:
      'Held in Barangay Mahawak, Medellin, the Mamagat Festival celebrates the community\'s fishing livelihood. Fishermen use Paluksoan (big boats) and Panuloy/Panabagak (small boats) to supply sardines (Tuloy) to Cebu City\'s Pasil Fish Market. "Mamagat," meaning manugat sa mananagat, involves helping fishermen unload their catch (hukbit) or buying fish (ambit). Through music, dance, and performances, it showcases life at sea.',
    image: "/images/image3.jpeg",
    barangay: "Mahawak",
    details: [
      "Features traditional Paluksoan and Panuloy boats",
      "Celebrates the sardine (Tuloy) fishing trade",
      "Showcases music, dance, and sea-life performances",
      "Honors the laborers and lab-asera of the fishing community",
    ],
  },
  {
    id: "anihanas-festival",
    name: "Anihanas Festival",
    category: "festival",
    tagline: "Harvest, Skill & Bayanihan",
    description:
      "Started in 2026 in Barangay Antipolo, Medellin, the Anihanas Festival celebrates the hardworking and faithful character of its people. Its name reflects Antipolo (AN), harvest (ANI), and skills/talent (HANAS). Highlighting farming, fishing, and bayanihan, it showcases local crops and fish, cultural performances, food fairs, and community exhibits, while honoring the Virgin of Candelaria.",
    image: "/images/image4.jpeg",
    barangay: "Antipolo",
    details: [
      "Name combines Antipolo (AN), harvest (ANI), and skill (HANAS)",
      "Features farming, fishing, and bayanihan traditions",
      "Honors the Virgin of Candelaria",
      "Showcases food fairs and cultural performances",
    ],
  },
  {
    id: "town-hall",
    name: "Medellin Town Hall",
    category: "landmark",
    tagline: "Where History Governs",
    description:
      "Founded on September 9, 1881, when Queen Isabela of Spain signed the royal decree creating the municipality, its name reflects Spanish and Latin American influence from Medellin, Colombia. The first government seat was in what is now Barangay Kawit (Poblacion Kawit), where local legends tell of Cawha, a leader whose presence repelled Moro raiders. Today the Town Hall stands as the seat of local governance and a symbol of Medellin's enduring legacy.",
    image: "/images/image5.jpeg",
    details: [
      "Founded September 9, 1881 by Royal Decree of Queen Isabela II",
      "Named after Medellin, Colombia through Spanish influence",
      "Original seat in Barangay Kawit (Poblacion Kawit)",
      "Symbol of the town's colonial and governance history",
    ],
  },
  {
    id: "museo-de-medellin",
    name: "Museo de Medellin",
    category: "heritage",
    tagline: "The Town's Collective Memory",
    description:
      'Housed in a refurbished heritage building from the early 1900s, the Museo de Medellin serves as the town\'s collective memory. It is a quiet, dignified space where the "Sugar Bowl" narrative comes to life through vintage photographs, antique farming implements, and relics from the BOMEDCO sugar mill\'s golden era. Walking through its halls, you trace the lineage of local families and the grit of the laborers who built the town\'s wealth.',
    image: "/images/image6.jpeg",
    details: [
      "Housed in a restored heritage building from the early 1900s",
      "Features vintage photos, farming implements, and BOMEDCO relics",
      "Tells the story of Medellin's evolution from raids to industry",
      "Preserves the stories of families who shaped the town",
    ],
  },
  {
    id: "aisle-of-medellin",
    name: "Aisle of Medellin",
    category: "nature",
    tagline: "A Cinematic Road Through the Sugar Bowl",
    description:
      "The Aisle of Medellin is a legendary stretch of highway that cuts a straight, silver line through a vast sea of emerald sugarcane. It is the town's grand entryway, where the sky feels wider and the air carries the faint, sweet scent of the harvest. For travelers heading north, this road is a cinematic experience — a favorite Instagrammable stop where road-trippers pull over to capture the symmetry of the pavement disappearing into the horizon.",
    image: "/images/image7.jpeg",
    details: [
      "Iconic sugarcane-lined highway leading into town",
      "Best visited at sunrise or dusk for golden-hour photography",
      "A top 'Instagrammable' stop for road-trippers in Cebu",
      "The symbolic gateway to the Sugar Bowl of Cebu",
    ],
  },
  {
    id: "bamboo-forest",
    name: "Medellin Bamboo Forest",
    category: "nature",
    tagline: "A Portal to Serenity",
    description:
      "In a quiet corner of Barangay Luy-a, the Medellin Bamboo Forest feels like a sudden portal to Kyoto. What began as a simple agricultural plantation has grown into a living green cathedral, where towering bamboo stalks lean inward to form a natural, swaying archway over a red-brick path. Visitors often rent traditional Kimonos, posing against the emerald backdrop for photos that look worlds away from the tropical coast.",
    image: "/images/image8.jpeg",
    barangay: "Luy-a",
    details: [
      "Natural bamboo archway over a red-brick path",
      "Kimono rental available for photo shoots",
      "Known for 'komorebi' — dappled sunlight through the canopy",
      "A serene stop on the road to Medellin town center",
    ],
  },
  {
    id: "dockside-medellin",
    name: "Dockside Medellin",
    category: "food",
    tagline: "Eat, Relax, and Watch the Sunset",
    description:
      "Once a simple docking area, Dockside Medellin is now a vibrant food court featuring an array of stalls serving everything from local Filipino favorites like barbecue and sisig to Japanese and Korean cuisine. The second floor offers a scenic dining experience with panoramic views of the water. Directly behind Dockside is the Medellin Boardwalk — a popular spot for jogging or sunset strolls.",
    image: "/images/image9.jpeg",
    details: [
      "Vibrant food court with Filipino, Japanese, and Korean options",
      "Second-floor scenic dining with panoramic sea views",
      "Adjacent to the Medellin Boardwalk",
      "Perfect sunset spot with ocean breeze",
    ],
  },
  {
    id: "tangke-de-gera",
    name: "Tangke de Gera",
    category: "heritage",
    tagline: "Ghost of the War",
    description:
      "For 75 years, a silent witness to World War II lay buried in the silt of the Dagusungan River. In 1945, during the liberation of Cebu, an American M5A1 Stuart Light Tank was reportedly struck by Japanese fire while crossing a bridge, plunging into the muddy depths. In a midnight operation in March 2020, the Philippine Army finally hauled the barnacled, rusted relic from the riverbed. Today it stands as a rugged monument — a gritty reminder of the town's role in the fight for freedom.",
    image: "/images/image10.jpeg",
    details: [
      "American M5A1 Stuart Light Tank from World War II",
      "Submerged in Dagusungan River for 75 years (1945–2020)",
      "Recovered in a midnight operation timed with low tide",
      "Symbol of Medellin's role in the Philippine liberation",
    ],
  },
  {
    id: "santo-nino-church",
    name: "Santo Niño Parish Church",
    category: "landmark",
    tagline: "Spiritual Anchor of Medellin",
    description:
      "Standing at the heart of the town's heritage district, the Santo Niño Parish Church serves as the spiritual anchor of Medellin. Unlike the rest of Cebu, which celebrates the Sinulog in January, this community uniquely honors the Holy Child in late April to commemorate the Kaplag — the historic discovery of the sacred image. Its quiet, sun-drenched plaza connects Medellin's colonial past to its vibrant modern-day spirit.",
    image: "/images/image11.jpeg",
    details: [
      "Celebrates the Holy Child in April, unique from the rest of Cebu",
      "Honors the Kaplag — historic discovery of the sacred image",
      "Known for the rhythmic Gozos hymn tradition",
      "Located near Dockside in the heritage district",
    ],
  },
  {
    id: "bomedco",
    name: "BOMEDCO Sugar Mill",
    category: "heritage",
    tagline: "The Engine of the Sugar Bowl",
    description:
      "Founded on June 4, 1928, BOMEDCO (Bogo-Medellin Development Company) operates the sugar mill that transformed Medellin from a quiet fishing village into an industrial powerhouse. Processing up to 3,000 tons of sugarcane per day from around 438 local planters, it produces centrifugal raw sugar and molasses. BOMEDCO has played a central role in shaping the town's economy and identity for nearly a century.",
    image: "/images/image12.jpeg",
    details: [
      "Founded June 4, 1928 — one of the oldest mills in Cebu",
      "Processes up to 3,000 tons of sugarcane per day",
      "Serves approximately 438 local sugarcane planters",
      "Operates BOMEDCO Agricultural Corporation (BAC) since 2000",
    ],
  },
  {
    id: "kawit-market",
    name: "Kawit Public Market",
    category: "food",
    tagline: "The Taste of Medellin",
    description:
      "The Kawit Public Market in Medellin is well-known for its wide variety of dried fish and local fruits. The market is a popular stop for visitors and residents looking to buy pasalubong (souvenirs) and local delicacies, showcasing the community's agricultural and fishing products. It's the best place to bring home a taste of Medellin.",
    image: "/images/image13.jpeg",
    details: [
      "Famous for dried fish and local tropical fruits",
      "Perfect for buying pasalubong (souvenirs)",
      "Showcases the town's agricultural and fishing produce",
      "A vibrant community hub for locals and visitors",
    ],
  },
  {
    id: "cnu-medellin",
    name: "Cebu Normal University – Medellin Campus",
    category: "landmark",
    tagline: "Education at the Heart of the Community",
    description:
      "Officially opened on June 30, 2008, the CNU Medellin Campus was established through the vision of Mayor Ricardo R. Ramirez and in partnership with Cebu Normal University. The campus was made possible with land, a building, and expansion space donated by the municipality. It serves as the only college institution in Medellin, providing higher education opportunities to the local community.",
    image: "/images/image14.jpeg",
    details: [
      "Officially opened June 30, 2008",
      "Land and buildings donated by the Municipality of Medellin",
      "The only college institution in Medellin",
      "Partnership between Mayor Ramirez and Cebu Normal University",
    ],
  },
  {
    id: "shrine-immaculate-conception",
    name: "Shrine of the Immaculate Conception",
    category: "landmark",
    tagline: "Stairway to Heaven",
    description:
      "Perched on a quiet hill in Barangay Kaputatan Norte, the Shrine of the Immaculate Conception offers soaring views and deep silence. Known locally for its 'stairway to heaven,' the shrine requires a climb up over a hundred steps, each one leading you closer to the open sky. At the summit, a majestic white statue of the Virgin Mary overlooks the vast blue expanse of the Visayan Sea — marking the spot where the town's original settlement once stood.",
    image: "/images/image15.jpeg",
    barangay: "Kaputatan Norte",
    details: [
      "Over 100 steps known as the 'stairway to heaven'",
      "White statue of the Virgin Mary overlooking the Visayan Sea",
      "Marks the site of Medellin's original settlement",
      "Escaped pirate raids forced residents to relocate inland",
    ],
  },
  {
    id: "funtastic-island",
    name: "Funtastic Island (Gibitngil Island)",
    category: "nature",
    tagline: "Leap Into the Deep Blue",
    description:
      "Just a short boat ride from the mainland lies Funtastic Island, a rugged limestone outcrop rising from the turquoise waters of the Visayan Sea. Once a hidden gem of Gibitngil Island, it has transformed into a vibrant adventure park where colorful cottages are perched precariously on jagged cliffs. The island's heartbeat is the thrill of the cliff jump — brave visitors leap from wooden platforms into crystal-clear depths below.",
    image: "/images/image16.jpeg",
    details: [
      "Accessible by a short boat ride from Medellin",
      "Famous for cliff jumping from wooden platforms",
      "Excellent snorkeling and kayaking in coral gardens",
      "Colorful cottages set against limestone cliffs and turquoise water",
    ],
  },
];

export const categories = [
  { value: "all", label: "All Spots" },
  { value: "festival", label: "Festivals" },
  { value: "heritage", label: "Heritage" },
  { value: "nature", label: "Nature" },
  { value: "food", label: "Food & Markets" },
  { value: "landmark", label: "Landmarks" },
];

export const categoryColors: Record<string, string> = {
  festival: "bg-amber-100 text-amber-800",
  heritage: "bg-stone-100 text-stone-800",
  nature: "bg-green-100 text-green-800",
  food: "bg-orange-100 text-orange-800",
  landmark: "bg-blue-100 text-blue-800",
};
