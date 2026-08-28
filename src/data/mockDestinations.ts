import { Destination } from '../types';

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'East Asia',
    tagline: 'Ancient temples, bamboo groves, and timeless tea ceremonies',
    description: 'Kyoto is the cultural heart of Japan, boasting over a thousand Buddhist temples, classical gardens, imperial palaces, Shinto shrines, and traditional wooden machiya houses.',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.94,
    reviewCount: 3420,
    coordinates: { lat: 35.0116, lng: 135.7681 },
    tags: ['Culture', 'Temples', 'Gastronomy', 'Gardens', 'History'],
    bestTimeToVisit: 'March – May & October – November',
    currency: {
      code: 'JPY',
      symbol: '¥',
      rateToUSD: 155
    },
    language: 'Japanese',
    timezone: 'GMT+9',
    averageDailyBudgetUSD: 180,
    vibes: ['Serene', 'Historic', 'Culinary', 'Artistic'],
    weatherInfo: [
      { season: 'Spring', months: 'Mar - May', tempRange: '12°C - 23°C', description: 'Cherry blossoms (sakura) peak in early April; mild and pleasant.', isPeak: true },
      { season: 'Summer', months: 'Jun - Aug', tempRange: '24°C - 34°C', description: 'Warm and humid with lush greenery and lively Gion Matsuri.', isPeak: false },
      { season: 'Autumn', months: 'Sep - Nov', tempRange: '14°C - 24°C', description: 'Vivid red maple foliage (koyo); crisp, clear evenings.', isPeak: true },
      { season: 'Winter', months: 'Dec - Feb', tempRange: '2°C - 10°C', description: 'Quiet, crisp season with occasional dusting of snow on temples.', isPeak: false }
    ],
    highlights: [
      'Dawn stroll through Fushimi Inari-taisha’s 10,000 vermilion torii gates',
      'Private matcha tea masterclass in an authentic Gion teahouse',
      'Bamboo forest meditation at sunrise in Arashiyama',
      'Multi-course Kaiseki dining at a 300-year-old riverside ryokan'
    ],
    localTips: [
      'Purchase an ICOCA card for seamless subway and bus transitions.',
      'Book morning temple entries before 8:00 AM to experience true silence.',
      'Always remove shoes when stepping onto tatami mats.'
    ],
    popularSpots: [
      {
        id: 'spot-fushimi',
        name: 'Fushimi Inari-taisha',
        category: 'culture',
        tagline: 'Iconic hillside shrine with endless vermilion torii tunnels',
        address: '68 Fukakusa Yabunouchicho, Fushimi Ward',
        coordinates: { lat: 34.9671, lng: 135.7727 },
        rating: 4.9,
        reviewCount: 4200,
        priceLevel: 1,
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2-3 hours',
        openingHours: 'Open 24/7',
        tips: 'Hike past the halfway Yotsutsuji intersection for uncrowded viewpoints.',
        tags: ['Shrine', 'Hiking', 'Photography', 'Must-See']
      },
      {
        id: 'spot-kinkakuji',
        name: 'Kinkaku-ji (Golden Pavilion)',
        category: 'culture',
        tagline: 'Zen temple whose top two floors are covered in pure gold leaf',
        address: '1 Kinkakujicho, Kita Ward',
        coordinates: { lat: 35.0394, lng: 135.7292 },
        rating: 4.85,
        reviewCount: 3100,
        priceLevel: 2,
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '1.5 hours',
        openingHours: '9:00 AM – 5:00 PM',
        tips: 'Visit around 3:30 PM for glowing afternoon sunlight reflected in the mirror pond.',
        tags: ['Zen', 'Architecture', 'UNESCO']
      },
      {
        id: 'spot-hoshinoya-stay',
        name: 'Hoshinoya Kyoto',
        category: 'stay',
        tagline: 'Luxury riverside pavilion sanctuary reached exclusively by wooden boat',
        address: 'Arashiyama, Ukyo Ward',
        coordinates: { lat: 35.0125, lng: 135.6710 },
        rating: 4.96,
        reviewCount: 380,
        priceLevel: 4,
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: 'Overnight Stay',
        tips: 'Request a water-facing room for morning mist views over the Oi River.',
        tags: ['Luxury Stay', 'Ryokan', 'Fine Dining', 'Scenic']
      },
      {
        id: 'spot-gion-michelin',
        name: 'Gion Sasaki Kaiseki',
        category: 'eat',
        tagline: 'Three-star Michelin innovative Kaiseki theater experience',
        address: 'Minamigawa, Gion, Higashiyama Ward',
        coordinates: { lat: 35.0037, lng: 135.7770 },
        rating: 4.95,
        reviewCount: 220,
        priceLevel: 4,
        image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2.5 hours',
        openingHours: '12:00 PM & 6:30 PM seatings',
        tips: 'Reservations open 2 months in advance on the 1st of each month.',
        tags: ['Michelin 3-Star', 'Kaiseki', 'Fine Dining']
      }
    ]
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Southern Europe',
    tagline: 'Pastel cliffside villages, azure waters, and sun-drenched lemon groves',
    description: 'A 50-kilometer stretch of dramatic Mediterranean coastline along Italy’s Sorrentine Peninsula, famed for cliffside pastel towns, fragrant lemon groves, and winding coastal roads.',
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.91,
    reviewCount: 2940,
    coordinates: { lat: 40.6340, lng: 14.6027 },
    tags: ['Coastal', 'Luxury', 'Romance', 'Seafood', 'Scenic Drives'],
    bestTimeToVisit: 'May – June & September – October',
    currency: {
      code: 'EUR',
      symbol: '€',
      rateToUSD: 0.92
    },
    language: 'Italian',
    timezone: 'GMT+1',
    averageDailyBudgetUSD: 320,
    vibes: ['Romantic', 'Dramatic', 'Sun-Kissed', 'Luxury'],
    weatherInfo: [
      { season: 'Late Spring', months: 'May - Jun', tempRange: '18°C - 26°C', description: 'Blooming flora, comfortable sea breezes, ideal swimming temperatures.', isPeak: true },
      { season: 'Peak Summer', months: 'Jul - Aug', tempRange: '26°C - 34°C', description: 'Vibrant beach clubs and boat excursions; high energy.', isPeak: true },
      { season: 'Early Autumn', months: 'Sep - Oct', tempRange: '20°C - 27°C', description: 'Warm water, fewer crowds, golden sunsets over Positano.', isPeak: true }
    ],
    highlights: [
      'Private Riva wooden speedboat charter to Capri and Faraglioni rocks',
      'Hiking the Path of the Gods (Sentiero degli Dei) high above the clouds',
      'Sunset aperitivo on a cliffside terrace in Positano',
      'Limoncello crafting workshop in a cliffside lemon pergola in Ravello'
    ],
    localTips: [
      'Prefer ferry shuttles between Positano and Amalfi over bus traffic in peak summer.',
      'Ravello offers serene mountain tranquility away from coastal port crowds.'
    ],
    popularSpots: [
      {
        id: 'spot-positano-spiaggia',
        name: 'Spiaggia Grande & Positano Village',
        category: 'activity',
        tagline: 'The iconic postcard beach and vertical pastel cliff town',
        address: 'Positano, Salerno',
        coordinates: { lat: 40.6281, lng: 14.4850 },
        rating: 4.88,
        reviewCount: 3500,
        priceLevel: 3,
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '4 hours',
        tips: 'Rent sun loungers early in the morning for front-row views.',
        tags: ['Beach', 'Scenic', 'Shopping']
      },
      {
        id: 'spot-villa-cimbrone',
        name: 'Villa Cimbrone & Infinity Terrace',
        category: 'culture',
        tagline: 'Terrace of Infinity with Roman marble busts overlooking the Tyrrhenian',
        address: 'Via Santa Chiara 26, Ravello',
        coordinates: { lat: 40.6450, lng: 14.6110 },
        rating: 4.95,
        reviewCount: 1800,
        priceLevel: 2,
        image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2 hours',
        tips: 'Sunset here is considered one of the finest vantage points in the Mediterranean.',
        tags: ['Gardens', 'Architecture', 'Panoramic View']
      }
    ]
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps & Zermatt',
    country: 'Switzerland',
    region: 'Central Europe',
    tagline: 'Majestic jagged peaks, glacier lakes, and alpine luxury',
    description: 'Home to the iconic Matterhorn, crystalline alpine lakes, panoramic cogwheel railways, and world-class chalet living in the heart of Europe.',
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.96,
    reviewCount: 2600,
    coordinates: { lat: 45.9765, lng: 7.7491 },
    tags: ['Mountains', 'Alpine', 'Hiking', 'Wellness', 'Luxury'],
    bestTimeToVisit: 'June – September & December – March',
    currency: {
      code: 'CHF',
      symbol: 'CHF',
      rateToUSD: 1.14
    },
    language: 'German / French',
    timezone: 'GMT+1',
    averageDailyBudgetUSD: 360,
    vibes: ['Majestic', 'Pure', 'Alpine', 'Pristine'],
    weatherInfo: [
      { season: 'Alpine Summer', months: 'Jun - Sep', tempRange: '14°C - 24°C', description: 'Lush green valleys, wildflower meadows, open hiking passes.', isPeak: true },
      { season: 'Winter Wonderland', months: 'Dec - Mar', tempRange: '-6°C - 3°C', description: 'World-renowned skiing, powder snow, cozy fondue fireplaces.', isPeak: true }
    ],
    highlights: [
      'Gornergrat cogwheel train ride with 360° views of 29 four-thousand-meter peaks',
      'Sunrise reflection of the Matterhorn in Lake Riffelsee',
      'Thermal bath relaxation at an infinity spa overlooking snowy pine forests',
      'Artisanal raclette and dry-cured Valais beef tasting in a heritage mountain refuge'
    ],
    localTips: [
      'The Swiss Travel Pass gives unlimited train, bus, and boat rides nationwide.',
      'Zermatt is completely car-free; electric e-taxis and horse carriages only.'
    ],
    popularSpots: [
      {
        id: 'spot-gornergrat',
        name: 'Gornergrat Railway & Summit',
        category: 'nature',
        tagline: 'Europe’s highest open-air cogwheel railway leading to 3,089m peak',
        address: 'Gornergrat, Zermatt',
        coordinates: { lat: 45.9833, lng: 7.7833 },
        rating: 4.97,
        reviewCount: 3100,
        priceLevel: 3,
        image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '4 hours',
        tips: 'Sit on the right side of the train going up for non-stop Matterhorn vistas.',
        tags: ['Scenic Train', 'Matterhorn', 'Glacier View']
      }
    ]
  },
  {
    id: 'reykjavik',
    name: 'Reykjavik & The Golden Coast',
    country: 'Iceland',
    region: 'Northern Europe',
    tagline: 'Geothermal hot springs, celestial aurora borealis, and volcanic black sands',
    description: 'A land forged by ice and fire. Experience geothermal lagoons, thunderous waterfalls, glowing glacier ice caves, and dancing northern lights.',
    coverImage: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.89,
    reviewCount: 2150,
    coordinates: { lat: 64.1466, lng: -21.9426 },
    tags: ['Wilderness', 'Hot Springs', 'Aurora', 'Geothermal', 'Road Trip'],
    bestTimeToVisit: 'September – March (Aurora) & June – August (Midnight Sun)',
    currency: {
      code: 'ISK',
      symbol: 'kr',
      rateToUSD: 140
    },
    language: 'Icelandic / English',
    timezone: 'GMT+0',
    averageDailyBudgetUSD: 260,
    vibes: ['Otherworldly', 'Elemental', 'Raw', 'Cozy'],
    weatherInfo: [
      { season: 'Midnight Sun', months: 'Jun - Aug', tempRange: '10°C - 16°C', description: '24-hour daylight, lush moss, accessible highland roads (F-roads).', isPeak: true },
      { season: 'Northern Lights', months: 'Sep - Mar', tempRange: '-3°C - 4°C', description: 'Dark skies ideal for auroras, snow landscapes, geothermal steam pools.', isPeak: true }
    ],
    highlights: [
      'Soaking in the mineral-rich silica waters of Blue Lagoon & Sky Lagoon',
      'Chasing the shimmering green ribbons of the Aurora Borealis under dark skies',
      'Walking beneath the Seljalandsfoss waterfall mist',
      'Ice cave spelunking in the crystal caverns of Vatnajökull glacier'
    ],
    localTips: [
      'Always check road.is and vedur.is before setting out on winter road trips.',
      'Tap water in Iceland is naturally pure glacial runoff; do not buy bottled water.'
    ],
    popularSpots: [
      {
        id: 'spot-sky-lagoon',
        name: 'Sky Lagoon Oceanfront Spa',
        category: 'activity',
        tagline: 'Geothermal cliffside infinity pool overlooking the North Atlantic',
        address: 'Vesturvör 44, Kópavogur',
        coordinates: { lat: 64.1167, lng: -21.9500 },
        rating: 4.93,
        reviewCount: 1900,
        priceLevel: 3,
        image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '3 hours',
        tips: 'Complete the full 7-step ritual including the glacier scrub and steam dome.',
        tags: ['Spa', 'Geothermal', 'Ocean View']
      }
    ]
  },
  {
    id: 'oaxaca',
    name: 'Oaxaca de Juárez',
    country: 'Mexico',
    region: 'Central America',
    tagline: 'Culinary alchemy, ancestral mezcal, and vibrant indigenous textiles',
    description: 'Mexico’s culinary capital where pre-Hispanic heritage thrives through intricate seven-mole traditions, artisanal mezcalerias, and historic stone courtyards.',
    coverImage: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.92,
    reviewCount: 1840,
    coordinates: { lat: 17.0732, lng: -96.7266 },
    tags: ['Culinary', 'Artisan', 'Mezcal', 'Colonial', 'Indigenous Culture'],
    bestTimeToVisit: 'October – April',
    currency: {
      code: 'MXN',
      symbol: '$',
      rateToUSD: 19.5
    },
    language: 'Spanish',
    timezone: 'GMT-6',
    averageDailyBudgetUSD: 110,
    vibes: ['Artisanal', 'Vibrant', 'Flavorsome', 'Spiritual'],
    weatherInfo: [
      { season: 'Dry Season', months: 'Nov - Apr', tempRange: '16°C - 29°C', description: 'Sunny, warm afternoons and cool pleasant evenings.', isPeak: true },
      { season: 'Festive Season (Día de Muertos)', months: 'Late Oct - Early Nov', tempRange: '18°C - 28°C', description: 'Streets adorned with marigolds and altars; culturally spectacular.', isPeak: true }
    ],
    highlights: [
      'Private tasting of wild agave mezcals in an artisanal palenque distillery',
      'Hands-on mole negro masterclass in a traditional Zapotec kitchen',
      'Exploring ancient ruins of Monte Albán perched above the Oaxaca valley',
      'Browsing handmade alebrijes and natural-dye wool rugs in Teotitlán del Valle'
    ],
    localTips: [
      'Visit Mercado 20 de Noviembre’s "Pasillo de Humo" for freshly grilled tlayudas.',
      'Mezcal is meant to be sipped slowly ("besos" / kissed), never shot.'
    ],
    popularSpots: [
      {
        id: 'spot-criollo',
        name: 'Criollo Tasting Room by Enrique Olvera',
        category: 'eat',
        tagline: 'Modern Oaxacan garden gastronomy with open wood-fired kitchen',
        address: 'Calzada Madero 129, Oaxaca',
        coordinates: { lat: 17.0650, lng: -96.7350 },
        rating: 4.89,
        reviewCount: 850,
        priceLevel: 3,
        image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2.5 hours',
        tips: 'Book the outdoor communal table during twilight hours.',
        tags: ['Gastronomy', 'Oaxacan', 'Garden']
      }
    ]
  },
  {
    id: 'cape-town',
    name: 'Cape Town & Winelands',
    country: 'South Africa',
    region: 'Southern Africa',
    tagline: 'Table Mountain grandeur, ocean cliffs, and world-class vineyard estates',
    description: 'A dazzling convergence of dramatic oceans, towering flat-top mountains, historic Cape Dutch wine estates, and vibrant Atlantic seaside dining.',
    coverImage: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.90,
    reviewCount: 2280,
    coordinates: { lat: -33.9249, lng: 18.4241 },
    tags: ['Wine', 'Wildlife', 'Ocean', 'Hiking', 'Scenic Coast'],
    bestTimeToVisit: 'November – April',
    currency: {
      code: 'ZAR',
      symbol: 'R',
      rateToUSD: 18.2
    },
    language: 'English / Afrikaans',
    timezone: 'GMT+2',
    averageDailyBudgetUSD: 160,
    vibes: ['Dynamic', 'Epic', 'Epicurean', 'Coastal'],
    weatherInfo: [
      { season: 'Summer', months: 'Dec - Mar', tempRange: '20°C - 29°C', description: 'Long sunny days, vibrant beach life at Clifton and Camps Bay.', isPeak: true }
    ],
    highlights: [
      'Cable car ascent or hiking Lion’s Head for panoramic Atlantic sunset',
      'Helicopter wine tasting flight across Franschhoek and Stellenbosch valleys',
      'Meeting African penguins at Boulders Beach in Simon’s Town',
      'Driving Chapman’s Peak Drive, one of the world’s most scenic coastal passes'
    ],
    localTips: [
      'Check Table Mountain wind conditions early in the morning before heading up.',
      'Tipping 10-15% is customary at restaurants and for car guards.'
    ],
    popularSpots: [
      {
        id: 'spot-boulders',
        name: 'Boulders Beach Penguin Colony',
        category: 'nature',
        tagline: 'Sheltered cove home to wild African penguins on granite sands',
        address: 'Simon’s Town, Cape Town',
        coordinates: { lat: -34.1970, lng: 18.4510 },
        rating: 4.88,
        reviewCount: 3200,
        priceLevel: 1,
        image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2 hours',
        tips: 'Visit in the late afternoon when penguins return from fishing in the bay.',
        tags: ['Wildlife', 'Penguins', 'Beach']
      }
    ]
  },
  {
    id: 'lake-como',
    name: 'Lake Como & Bellagio',
    country: 'Italy',
    region: 'Southern Europe',
    tagline: 'Aristocratic villas, botanical gardens, and mirrored alpine waters',
    description: 'The crown jewel of the Lombardy lakes, fringed by Neoclassical villas, cypress groves, romantic lakeside promenades, and private Riva wooden launches.',
    coverImage: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.93,
    reviewCount: 1980,
    coordinates: { lat: 45.9867, lng: 9.2625 },
    tags: ['Weekend escapes', 'Luxury', 'Villas', 'Romantic', 'Lakes'],
    bestTimeToVisit: 'April – June & September – October',
    currency: { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
    language: 'Italian',
    timezone: 'GMT+1',
    averageDailyBudgetUSD: 340,
    vibes: ['Romantic', 'Refined', 'Serene', 'Lakeside'],
    weatherInfo: [
      { season: 'Spring', months: 'Apr - Jun', tempRange: '16°C - 24°C', description: 'Azaleas and rhododendrons bloom in terraced villa gardens.', isPeak: true },
      { season: 'Autumn', months: 'Sep - Oct', tempRange: '15°C - 22°C', description: 'Gentle mist, golden foliage, calm uncrowded waters.', isPeak: true }
    ],
    highlights: [
      'Private Riva wooden boat cruise passing Villa del Balbianello',
      'Botanical garden walk through Villa Carlotta’s cliffside terraces',
      'Sunset Bellini cocktail overlooking the Bellagio promontory'
    ],
    localTips: [
      'Use the central lake passenger ferry triangle between Bellagio, Varenna, and Menaggio.',
      'Pre-book Villa del Balbianello garden tickets at least 2 weeks in advance.'
    ],
    popularSpots: [
      {
        id: 'spot-balbianello',
        name: 'Villa del Balbianello',
        category: 'culture',
        tagline: 'Storied 18th-century peninsula villa and sculpted holm-oak gardens',
        address: 'Via Guido Monzino 1, Lenno',
        coordinates: { lat: 45.9654, lng: 9.2023 },
        rating: 4.96,
        reviewCount: 2400,
        priceLevel: 3,
        image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2.5 hours',
        tips: 'Arrive by water taxi from Lenno for the iconic cinematic arrival.',
        tags: ['Villa', 'Gardens', 'History', 'Cinema']
      }
    ]
  },
  {
    id: 'santorini',
    name: 'Santorini & Oia',
    country: 'Greece',
    region: 'Southern Europe',
    tagline: 'Caldera cliffs, cobalt domes, and sunset amphitheaters',
    description: 'An iconic volcanic island in the Aegean Sea, famed for whitewashed Cycladic architecture, volcanic black sand beaches, and world-renowned caldera sunsets.',
    coverImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.91,
    reviewCount: 3820,
    coordinates: { lat: 36.3932, lng: 25.4615 },
    tags: ['Beaches', 'Romantic', 'Sunsets', 'Luxury', 'Islands'],
    bestTimeToVisit: 'May – June & September – October',
    currency: { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
    language: 'Greek / English',
    timezone: 'GMT+2',
    averageDailyBudgetUSD: 310,
    vibes: ['Romantic', 'Sun-Kissed', 'Architectural', 'Dramatic'],
    weatherInfo: [
      { season: 'Summer', months: 'Jun - Sep', tempRange: '25°C - 33°C', description: 'Sun-drenched days, warm Aegean waters, vibrant evening dining.', isPeak: true }
    ],
    highlights: [
      'Caldera rim hike from Fira to Oia along ancient donkey paths',
      'Catamaran sunset sailing with freshly grilled Aegean sea bass',
      'Assyrtiko wine tasting carved into volcanic stone cellars'
    ],
    localTips: [
      'Stay in Imerovigli for caldera vistas with greater privacy than Oia.',
      'Rent an ATV or small car to easily explore Akrotiri and Pyrgos village.'
    ],
    popularSpots: [
      {
        id: 'spot-oia-sunset',
        name: 'Oia Castle & Windmills',
        category: 'culture',
        tagline: 'Celebrated sunset vantage point over whitewashed cliff dwellings',
        address: 'Oia, Santorini',
        coordinates: { lat: 36.4618, lng: 25.3753 },
        rating: 4.92,
        reviewCount: 4500,
        priceLevel: 1,
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '2 hours',
        tips: 'Claim a spot at least 90 minutes before golden hour in peak summer.',
        tags: ['Sunset', 'Viewpoint', 'Photography']
      }
    ]
  },
  {
    id: 'san-sebastian',
    name: 'San Sebastián & Basque Coast',
    country: 'Spain',
    region: 'Southern Europe',
    tagline: 'Michelin culinary Mecca, pintxo bars, and crescent shell bay',
    description: 'The culinary crown of Europe, where world-record Michelin stars meet lively Old Town pintxo crawls along the pristine crescent sands of La Concha.',
    coverImage: 'https://images.unsplash.com/photo-1509840841025-9088ba78a826?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.95,
    reviewCount: 2450,
    coordinates: { lat: 43.3183, lng: -1.9812 },
    tags: ['Food', 'Gastronomy', 'Beaches', 'Weekend escapes', 'Culture'],
    bestTimeToVisit: 'May – October',
    currency: { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
    language: 'Spanish / Basque',
    timezone: 'GMT+1',
    averageDailyBudgetUSD: 230,
    vibes: ['Culinary', 'Artistic', 'Lively', 'Coastal'],
    weatherInfo: [
      { season: 'Summer', months: 'Jun - Sep', tempRange: '19°C - 27°C', description: 'Warm beach weather, endless pintxo nights, surf swells.', isPeak: true }
    ],
    highlights: [
      'Guided pintxo bar crawl through Parte Vieja paired with sparkling Txakoli wine',
      'Morning swim in the calm turquoise waters of La Concha bay',
      'Three-star Michelin tasting dinner at Arzak or Akelarre'
    ],
    localTips: [
      'Order warm cooked-to-order pintxos ("raciones calientes") from the blackboard.',
      'Drop your used paper napkins on the floor as locals do in traditional tavernas.'
    ],
    popularSpots: [
      {
        id: 'spot-la-vina',
        name: 'La Viña Basque Cheesecake & Bar',
        category: 'eat',
        tagline: 'Birthplace of the legendary caramelized Basque burnt cheesecake',
        address: 'Calle 31 de Agosto 3, Donostia',
        coordinates: { lat: 43.3235, lng: -1.9840 },
        rating: 4.94,
        reviewCount: 3100,
        priceLevel: 2,
        image: 'https://images.unsplash.com/photo-1509840841025-9088ba78a826?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '45 mins',
        tips: 'Pair with a glass of Pedro Ximénez sweet sherry.',
        tags: ['Dessert', 'Iconic', 'Pintxos']
      }
    ]
  },
  {
    id: 'lofoten',
    name: 'Lofoten Islands',
    country: 'Norway',
    region: 'Northern Europe',
    tagline: 'Dramatic Arctic fjords, crimson rorbuer cabins, and midnight light',
    description: 'An archipelago of razor-sharp peaks rising straight out of Arctic waters, dotted with crimson fishermen cabins, surfing beaches, and dancing auroras.',
    coverImage: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.96,
    reviewCount: 1640,
    coordinates: { lat: 68.1667, lng: 13.7500 },
    tags: ['Hidden gems', 'Nature', 'Mountains', 'Adventure', 'Wilderness'],
    bestTimeToVisit: 'June – August (Midnight Sun) & September – March (Aurora)',
    currency: { code: 'NOK', symbol: 'kr', rateToUSD: 10.8 },
    language: 'Norwegian / English',
    timezone: 'GMT+1',
    averageDailyBudgetUSD: 270,
    vibes: ['Otherworldly', 'Pristine', 'Dramatic', 'Nordic'],
    weatherInfo: [
      { season: 'Midnight Sun', months: 'Jun - Aug', tempRange: '11°C - 18°C', description: '24h daylight, vibrant wildflowers, Arctic ocean swims.', isPeak: true }
    ],
    highlights: [
      'Hiking Reinebringen for Europe’s most dramatic fjord panorama',
      'Kayaking crystalline fjords between red wooden rorbuer cottages in Reine',
      'Arctic surfing at Unstad Beach under northern skies'
    ],
    localTips: [
      'Rent a high-clearance EV or hybrid car to navigate scenic coastal route E10.',
      'Stay in a converted historical rorbu over the water for the authentic experience.'
    ],
    popularSpots: [
      {
        id: 'spot-reinebringen',
        name: 'Reinebringen Summit Trail',
        category: 'activity',
        tagline: 'Sherpa-built stone staircase leading to legendary 360° fjord vista',
        address: 'Reine, Lofoten',
        coordinates: { lat: 67.9280, lng: 13.0780 },
        rating: 4.97,
        reviewCount: 2200,
        priceLevel: 1,
        image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: '3.5 hours',
        tips: 'Climb during evening golden light for illuminated turquoise waterways.',
        tags: ['Hiking', 'Panoramic', 'Fjords']
      }
    ]
  },
  {
    id: 'queenstown',
    name: 'Queenstown & Southern Lakes',
    country: 'New Zealand',
    region: 'Oceania',
    tagline: 'Alpine adventure capital, glacial fiords, and pinot noir vineyards',
    description: 'Set against the dramatic Remarkables mountain range along crystal Lake Wakatipu, Queenstown is the world capital of adrenaline, alpine tranquility, and Central Otago wines.',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop'
    ],
    rating: 4.94,
    reviewCount: 2190,
    coordinates: { lat: -45.0312, lng: 168.6626 },
    tags: ['Adventure', 'Nature', 'Mountains', 'Wine', 'Trending'],
    bestTimeToVisit: 'December – March (Summer) & June – September (Ski)',
    currency: { code: 'NZD', symbol: '$', rateToUSD: 1.65 },
    language: 'English / Māori',
    timezone: 'GMT+12',
    averageDailyBudgetUSD: 240,
    vibes: ['Thrilling', 'Pure', 'Alpine', 'Scenic'],
    weatherInfo: [
      { season: 'Summer', months: 'Dec - Mar', tempRange: '16°C - 26°C', description: 'Long sunny days, lake cruises, hiking high alpine passes.', isPeak: true }
    ],
    highlights: [
      'Helicopter flight into Milford Sound landing on glacial ice shelves',
      'Tasting world-renowned Central Otago Pinot Noirs in Gibbston Valley',
      'Cruising Lake Wakatipu on the historic TSS Earnslaw steamship'
    ],
    localTips: [
      'Order Fergburger ahead via phone or online to skip the legendary 45-minute street line.',
      'Take the Skyline Gondola up Bob’s Peak for panoramic sunset cocktails.'
    ],
    popularSpots: [
      {
        id: 'spot-milford-sound',
        name: 'Milford Sound (Piopiotahi)',
        category: 'nature',
        tagline: 'Eighth wonder of the world with towering waterfalls and fur seals',
        address: 'Fiordland National Park',
        coordinates: { lat: -44.6715, lng: 167.9256 },
        rating: 4.98,
        reviewCount: 4100,
        priceLevel: 3,
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        estimatedDuration: 'Full Day',
        tips: 'Even on rainy days, thousands of temporary waterfalls cascade down sheer granite cliffs.',
        tags: ['UNESCO', 'Fiord', 'Waterfalls', 'Wildlife']
      }
    ]
  }
];
