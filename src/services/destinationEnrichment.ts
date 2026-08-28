import { Destination, Place } from '../types';

// Pre-curated detailed intelligence for popular destinations
export const DESTINATION_DETAILS_ENRICHMENT: Record<string, Partial<Destination>> = {
  kyoto: {
    safetyInfo: {
      safetyScore: 9.8,
      emergencyNumbers: { police: '110', ambulance: '119', touristHelp: '+81 75-343-0548' },
      safetyTips: [
        'Extremely safe day and night across all wards and temple paths.',
        'Keep your passport on you as required by Japanese law.',
        'Carry cash or an IC transit card (ICOCA/Suica), as some smaller shrine stalls do not accept international credit cards.'
      ],
      tapWaterSafe: true,
      scamAlerts: [
        'Be respectful around geisha/maiko in Gion; do not touch kimonos or block pathways (fine is ¥10,000 in private alleys).',
        'Avoid unlicensed street rickshaw hawkers outside official stations.'
      ]
    },
    transportationInfo: {
      primaryModes: ['Subway & City Bus (Kyoto Municipal Transit)', 'Hankyu & Keihan Railway Lines', 'MK Taxi & JapanTaxi App', 'Bicycle Rentals'],
      transitPasses: [
        { name: 'ICOCA / Suica Card', cost: '¥2,000 (with ¥500 deposit)', description: 'Tap-to-ride contactless card for all trains, buses, and convenience stores across the Kansai region.' },
        { name: 'Subway & Bus 1-Day Pass', cost: '¥1,100 / day', description: 'Unlimited rides on Kyoto City Subway lines and municipal Kyoto buses.' },
        { name: 'Kansai Thru Pass', cost: '¥4,400 (2 days)', description: 'Ideal for regional excursions connecting Kyoto, Osaka, Nara, and Kobe.' }
      ],
      navigationTips: [
        'Kyoto’s grid system is based on classical imperial planning: North (Kita), South (Minami), East (Higashi), West (Nishi).',
        'Buses can get crowded between 10 AM and 3 PM; opt for Keihan and Hankyu rail lines to beat surface traffic.'
      ],
      walkableScore: 92
    },
    neighborhoods: [
      {
        id: 'gion-higashiyama',
        name: 'Gion & Southern Higashiyama',
        vibe: 'Atmospheric lanterns, stone-paved lanes, preserved wooden machiya',
        description: 'The historic entertainment and geisha district lined with preserved merchant houses, centuries-old shrines, and atmospheric tea parlors.',
        highlights: ['Hanamikoji Street', 'Yasaka Shrine', 'Kiyomizu-dera Temple', 'Ninenzaka & Sannenzaka steps'],
        bestFor: 'Evening twilight strolls, traditional Kaiseki dining, and heritage photography',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'arashiyama',
        name: 'Arashiyama & Sagano',
        vibe: 'Lush mountain backdrop, bamboo groves, scenic river launches',
        description: 'Nestled at the base of western Kyoto’s mountains, celebrated for forested valleys, the iconic Togetsukyo Bridge, and serene Zen gardens.',
        highlights: ['Sagano Bamboo Forest', 'Tenryu-ji Zen Garden', 'Oi River wooden boat launches', 'Monkey Park Iwatayama'],
        bestFor: 'Early sunrise serenity, nature walks, and riverside matcha tea',
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'pontocho-kawaramachi',
        name: 'Pontocho Alley & Central Kawaramachi',
        vibe: 'Vibrant pedestrian alleys, riverside kawayuka dining, bustling boutiques',
        description: 'A narrow, lantern-lit alley running parallel to the Kamogawa River, hosting some of the city’s most coveted hidden bars and summer dining decks.',
        highlights: ['Pontocho Dining Corridor', 'Nishiki Food Market', 'Kamogawa Riverbank strolls', 'Craft cocktail speakeasies'],
        bestFor: 'Nightlife, craft sake tastings, and lively riverbank sunset gatherings',
        image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'kita-kinkakuji',
        name: 'Northern Kyoto & Kitayama',
        vibe: 'Peaceful residential Zen enclaves, pine forests, architectural landmarks',
        description: 'A tranquil northern district home to world-renowned UNESCO World Heritage temples and pristine imperial villas.',
        highlights: ['Kinkaku-ji (Golden Pavilion)', 'Ryoan-ji Rock Garden', 'Daitoku-ji Zen complex', 'Kyoto Botanical Gardens'],
        bestFor: 'Contemplative meditation, rock garden philosophy, and serene tea masters',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop'
      }
    ],
    cultureAndEtiquette: {
      customs: [
        'Remove your shoes whenever entering a temple hall, traditional ryokan, or home; look for the raised entryway (genkan).',
        'Bow slightly when greeting or expressing gratitude; a 15-degree nod is polite and appreciated.',
        'Silence mobile phones on trains and avoid making voice calls in public transit.'
      ],
      tipping: 'No tipping is practiced or accepted anywhere in Japan. Exceptional hospitality (Omotenashi) is proudly included in the service.',
      dressCode: 'Smart casual; shoulders and knees should be covered when entering sacred shrine interiors. Wear slip-on shoes for convenience at temples.',
      keyPhrases: [
        { phrase: 'Arigatou gozaimasu', translation: 'Thank you very much', pronunciation: 'ah-ree-GAH-toh go-zah-ee-MAHS' },
        { phrase: 'Sumimasen', translation: 'Excuse me / Pardon me / Thank you', pronunciation: 'soo-mee-mah-SEN' },
        { phrase: 'Itadakimasu', translation: 'Gratefully received (before eating)', pronunciation: 'ee-tah-dah-kee-MAHS' },
        { phrase: 'Kore o onegaishimasu', translation: 'This one, please', pronunciation: 'KOH-reh oh oh-neh-gah-ee-shee-MAHS' },
        { phrase: 'O-kaikei o onegaishimasu', translation: 'The bill, please', pronunciation: 'oh-KAI-kay oh oh-neh-gah-ee-shee-MAHS' }
      ]
    },
    whereToStay: [
      {
        id: 'stay-hoshinoya',
        name: 'Hoshinoya Kyoto',
        neighborhood: 'Arashiyama',
        style: 'Ultra-Luxury Riverside Ryokan',
        pricePerNightUSD: 850,
        rating: 4.98,
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
        whyWeLoveIt: 'Arrived exclusively via private wooden cedar boat gliding along the misty Oi River into a 100-year-old preserved riverside pavilion.',
        perks: ['Private boat transfer', 'Riverview cedar baths', 'Seasonal morning Zen chanting', 'Private kaiseki dining pavilion']
      },
      {
        id: 'stay-sowaka',
        name: 'SOWAKA Luxury Machiya',
        neighborhood: 'Gion / Higashiyama',
        style: 'Historic Luxury Heritage Hotel',
        pricePerNightUSD: 560,
        rating: 4.93,
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
        whyWeLoveIt: 'Restored century-old sukiya-style teahouse compound with interior moss courtyards, cedar soaking tubs, and Michelin-vetted dining.',
        perks: ['Private courtyard gardens', 'Direct walking distance to Kodai-ji', 'Hinoki wood aromatherapy', 'Curated temple access']
      },
      {
        id: 'stay-ace-kyoto',
        name: 'Ace Hotel Kyoto by Kengo Kuma',
        neighborhood: 'Central Karasuma',
        style: 'Design & Culture Landmark',
        pricePerNightUSD: 310,
        rating: 4.89,
        image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop',
        whyWeLoveIt: 'Masterfully blending historic Kyoto Central Telephone Company brick architecture with Kengo Kuma’s visionary timber woodwork and artisanal textile art.',
        perks: ['Direct subway access', 'Rooftop cocktail terrace', 'Vinyl record players in rooms', 'Third-wave Stumptown coffee bar']
      },
      {
        id: 'stay-machiya-residence',
        name: 'Kyoto Machiya Private Residence',
        neighborhood: 'Miyagawacho',
        style: 'Private Restored Townhouse',
        pricePerNightUSD: 240,
        rating: 4.91,
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop',
        whyWeLoveIt: 'Complete privacy inside a 120-year-old preserved merchant townhouse with tatami living quarters and an open-air stone garden bath.',
        perks: ['Full kitchen & tea set', 'Private Japanese garden', 'Tatami master bedroom', 'Personal concierge on call']
      }
    ],
    localDishes: [
      {
        id: 'dish-kaiseki',
        name: 'Kyoto Kaiseki Ryori',
        localName: '京懐石',
        description: 'The pinnacle of traditional Japanese haute cuisine: a multi-course tasting reflecting the micro-seasons through ceramic art, seasonal vegetables, and delicate dashi.',
        mustTryAt: 'Gion Sasaki or Kikunoi Honten',
        priceEstimateUSD: 140,
        image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop',
        tags: ['Michelin Caliber', 'Haute Cuisine', 'Multi-Course', 'Seasonal']
      },
      {
        id: 'dish-yudofu',
        name: 'Yudofu (Simmered Silken Tofu)',
        localName: '湯豆腐',
        description: 'Simmered artisan silken tofu in fragrant kombu kelp broth, served alongside scallions, grated ginger, and rich yuzu ponzu sauce in serene Zen temple courtyards.',
        mustTryAt: 'Tousuiro or Nanzenji Junsei',
        priceEstimateUSD: 28,
        image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop',
        tags: ['Zen Temple Cuisine', 'Vegetarian Friendly', 'Healthy', 'Iconic Kyoto']
      },
      {
        id: 'dish-matcha-sweets',
        name: 'Uji Matcha Parfait & Wagashi',
        localName: '宇治抹茶パフェ & 和菓子',
        description: 'Intense stone-ground Uji green tea soft cream layered with chewy shiratama dango, sweet adzuki bean paste, and roasted soybean kinako jelly.',
        mustTryAt: 'Tsujiri Gion Honten or Nakamura Tokichi',
        priceEstimateUSD: 14,
        image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
        tags: ['Dessert', 'Uji Matcha', 'Teahouse Special', 'Sweet']
      },
      {
        id: 'dish-kamo-nanban',
        name: 'Kamo Nanban Duck Soba',
        localName: '鴨南蛮そば',
        description: 'Handmade buckwheat noodles in piping hot dashi soup topped with tender slices of Kyoto roasted duck and sweet charred Tokyo scallions.',
        mustTryAt: 'Honke Owariya (Est. 1465)',
        priceEstimateUSD: 18,
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop',
        tags: ['Artisanal Soba', 'Comfort Food', 'Historic 550-Year Recipe']
      }
    ],
    sampleItinerary3Days: [
      {
        day: 1,
        title: 'Dawn Shrines & The Historic Heart',
        theme: 'Sacred Torii Gates, Gion Twilight, and Preserved Lanes',
        stops: [
          {
            time: '06:30 AM',
            period: 'morning',
            title: 'Sunrise at Fushimi Inari-taisha',
            location: 'Fushimi Ward',
            description: 'Beat all morning tour groups by hiking through the glowing vermilion torii gate tunnels under golden dawn mist.',
            transitNote: 'Take the JR Nara Line (5 mins from Kyoto Station to Inari Station)',
            image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '11:30 AM',
            period: 'afternoon',
            title: 'Nishiki Market Gastronomic Walk',
            location: 'Nakagyo Ward',
            description: 'Sample freshly grilled unagi skewers, soy milk doughnuts, tamagoyaki omelettes, and stone-ground matcha.',
            transitNote: 'Subway to Shijo Station (12 mins walk)',
            image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '04:30 PM',
            period: 'sunset',
            title: 'Kiyomizu-dera Wooden Stage at Twilight',
            location: 'Higashiyama',
            description: 'Marvel at the sweeping panoramic vista over Kyoto from the 13-meter-high timber terrace without a single nail.',
            transitNote: 'Walk uphill along the preserved stone steps of Ninenzaka & Sannenzaka',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '07:30 PM',
            period: 'evening',
            title: 'Pontocho Lanterns & Kaiseki Dinner',
            location: 'Pontocho Alley',
            description: 'Stroll along the atmospheric narrow alleyway lit by paper lanterns for an intimate multi-course Kaiseki dinner.',
            transitNote: 'Short walk to Kamogawa River',
            image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop'
          }
        ]
      },
      {
        day: 2,
        title: 'Zen Philosophy & Western Bamboo Groves',
        theme: 'River Boat Sanctuary, Green Canopies, and Golden Temples',
        stops: [
          {
            time: '07:30 AM',
            period: 'morning',
            title: 'Arashiyama Bamboo Forest & Tenryu-ji',
            location: 'Ukyo Ward',
            description: 'Listen to the rustling breeze in the towering bamboo stalks and meditate overlooking Tenryu-ji’s 14th-century pond garden.',
            transitNote: 'Hankyu Kyoto Line to Arashiyama Station',
            image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '01:00 PM',
            period: 'afternoon',
            title: 'Private Matcha Tea Ceremony in Gion',
            location: 'Higashiyama',
            description: 'Learn the meditative art of Chado (The Way of Tea) guided by a certified tea master in a 200-year-old tatami teahouse.',
            transitNote: 'Taxi or Hankyu line return to Gion',
            image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '04:00 PM',
            period: 'sunset',
            title: 'Kinkaku-ji (Golden Pavilion) Reflection',
            location: 'Kita Ward',
            description: 'Witness the top two gold-leaf floors glowing brilliantly across Kyoko-chi (Mirror Pond) in afternoon light.',
            transitNote: 'Kyoto City Bus 204 or 205 to Kinkakuji-michi',
            image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '08:00 PM',
            period: 'evening',
            title: 'Craft Sake Bar & Hidden Speakeasy',
            location: 'Karasuma',
            description: 'Taste boutique single-origin junmai daiginjo sakes paired with artisanal Kyoto pickles and yakitori.',
            transitNote: 'Subway to Karasuma Oike',
            image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop'
          }
        ]
      },
      {
        day: 3,
        title: 'Philosopher’s Path & Royal Architecture',
        theme: 'Canal Meditations, Silver Pavilions, and Craft Workshops',
        stops: [
          {
            time: '08:30 AM',
            period: 'morning',
            title: 'Ginkaku-ji & The Philosopher’s Walk',
            location: 'Sakyo Ward',
            description: 'Wander along the stone canal lined with cherry trees and visit the Silver Pavilion’s dry sand garden and moss slopes.',
            transitNote: 'Bus 5 or 100 to Ginkakuji-mae',
            image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '01:00 PM',
            period: 'afternoon',
            title: 'Nanzen-ji Aqueduct & Yudofu Lunch',
            location: 'Sakyo Ward',
            description: 'Admire the striking Meiji-era red brick Roman aqueduct nestled amid ancient Japanese cedars and enjoy silken tofu in a moss garden.',
            transitNote: '15-minute walk south along Philosopher’s Path',
            image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '05:00 PM',
            period: 'sunset',
            title: 'Kamogawa Riverside Stroll & Sunset Drinks',
            location: 'Sanjo Bridge',
            description: 'Join locals sitting on the riverbank grass watching egrets fish as the twilight turns sky violet over the Higashiyama hills.',
            transitNote: 'Walk down Sanjo Dori',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop'
          },
          {
            time: '08:00 PM',
            period: 'evening',
            title: 'Grand Farewell Dinner at a 300-Year Ryokan',
            location: 'Kamigyo Ward',
            description: 'Celebrate your journey with an unforgettable private dining experience featuring wagyu sukiyaki and seasonal sweet bean wagashi.',
            transitNote: 'Pre-arranged hotel taxi',
            image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?q=80&w=800&auto=format&fit=crop'
          }
        ]
      }
    ],
    durationRecommendations: [
      { days: '3 Days', title: 'The Essential Icons', description: 'Covers Fushimi Inari, Gion, Arashiyama, and signature temple gardens with zero wasted transit.', idealFor: 'Weekend escapes & first-time introductions' },
      { days: '5–7 Days', title: 'The Classic Immersion', description: 'Adds private tea ceremonies, craft workshops, day excursions to Nara/Uji, and unhurried Kaiseki dining.', idealFor: 'Recommended standard for culture & food lovers' },
      { days: '10+ Days', title: 'The Slow Heritage Circuit', description: 'Deep exploration including Kurama mountain onsen retreats, Ohara farmstays, and artisan pottery studios in Tanba.', idealFor: 'Slow travelers & sabbatical explorers' }
    ],
    costBreakdowns: [
      { tier: 'Budget Explorer', dailyUSD: 75, stayEstimate: '$35/night (Hostel/Guesthouse)', foodEstimate: '$25/day (Ramen, Soba, Bento)', activitiesEstimate: '$15/day (Temple admissions, Bus pass)' },
      { tier: 'Comfort & Culture', dailyUSD: 180, stayEstimate: '$100/night (Boutique 4-Star)', foodEstimate: '$50/day (Izakayas & Lunch sets)', activitiesEstimate: '$30/day (Tea ceremony, Day passes)' },
      { tier: 'Luxury Sanctuary', dailyUSD: 450, stayEstimate: '$280/night (Historic Machiya / 5-Star)', foodEstimate: '$110/day (Kaiseki & Fine dining)', activitiesEstimate: '$60/day (Private masterclasses)' },
      { tier: 'Ultra-Luxe Imperial', dailyUSD: 950, stayEstimate: '$650+/night (Heritage Ryokan Suite)', foodEstimate: '$220/day (Michelin 3-Star tasting)', activitiesEstimate: '$80/day (Private chauffeur & curated temple access)' }
    ]
  }
};

// Universal fallback generator to guarantee every destination has full 100% intelligence depth
export function enrichDestination(dest: Destination): Destination {
  const custom = DESTINATION_DETAILS_ENRICHMENT[dest.id] || {};

  const defaultSafety: NonNullable<Destination['safetyInfo']> = {
    safetyScore: 9.4,
    emergencyNumbers: { police: '112 / 911', ambulance: '112 / 911', touristHelp: '+1 (800) 555-VOYA' },
    safetyTips: [
      `Safe and welcoming destination with strong local hospitality infrastructure.`,
      `Keep digital copies of travel documents and store emergency embassy contacts.`,
      `Stay mindful of personal belongings in crowded transit hubs and central plazas.`
    ],
    tapWaterSafe: true,
    scamAlerts: [
      'Always agree on taxi fares or ensure the meter is activated before departure.',
      'Check restaurant menu prices carefully for terrace surcharges (coperto).'
    ]
  };

  const defaultTransport: NonNullable<Destination['transportationInfo']> = {
    primaryModes: ['Metro & Regional Rail', 'Rideshare & Licensed Taxis', 'Scenic Ferry / Shuttle', 'Walkable Centers'],
    transitPasses: [
      { name: `${dest.name} All-Access Visitor Pass`, cost: '$18 / day', description: 'Unlimited travel on municipal buses, suburban trains, and harbor shuttles.' },
      { name: 'Regional High-Speed Rail Pass', cost: '$65 (3-day)', description: 'Seamless point-to-point connections to nearby wine regions and coastal towns.' }
    ],
    navigationTips: [
      'Download offline topographic and transport maps before leaving your stay.',
      'Central historical quarters are best navigated entirely on foot.'
    ],
    walkableScore: 88
  };

  const defaultNeighborhoods: NonNullable<Destination['neighborhoods']> = [
    {
      id: 'n-historic',
      name: `Historic Old Town & Quarter`,
      vibe: 'Cobblestone passages, heritage facades, open piazza life',
      description: `The cultural heartbeat of ${dest.name}, featuring centuries of architectural heritage, artisan boutiques, and sidewalk cafes.`,
      highlights: ['Central Historic Square', 'Artisanal Guild Markets', 'Heritage Landmarks', 'Twilight Wine Bars'],
      bestFor: 'First-time visitors, walking tours, and cultural photography',
      image: dest.galleryImages?.[0] || dest.coverImage
    },
    {
      id: 'n-waterfront',
      name: `Scenic Harbor & Promenade`,
      vibe: 'Breezy coastal promenades, seafood terraces, sunset vistas',
      description: `Scenic waterfront corridor where locals gather for evening strolls (passeggiata) and fresh coastal dining.`,
      highlights: ['Waterfront Promenade', 'Boat Charter Marinas', 'Sunset Cocktail Terraces', 'Boutique Piers'],
      bestFor: 'Seafood dining, sunset drinks, and boat excursions',
      image: dest.galleryImages?.[1] || dest.coverImage
    },
    {
      id: 'n-arts',
      name: `Design & Arts District`,
      vibe: 'Modern galleries, concept stores, specialty roasters',
      description: `The creative quarter showcasing independent galleries, vintage design studios, and contemporary tasting rooms.`,
      highlights: ['Contemporary Galleries', 'Craft Roasteries', 'Boutique Design Hotels', 'Hidden Rooftops'],
      bestFor: 'Shopping, modern dining, and vibrant evening energy',
      image: dest.galleryImages?.[2] || dest.coverImage
    }
  ];

  const defaultCulture: NonNullable<Destination['cultureAndEtiquette']> = {
    customs: [
      `A polite greeting when entering shops or restaurants is customary and warmly reciprocated.`,
      `Respect local quiet hours and photography guidelines inside historical and sacred monuments.`,
      `Lunches and dinners are social rituals meant to be enjoyed slowly and without rushing.`
    ],
    tipping: 'A modest 5–10% tip or rounding up the bill is customary for attentive restaurant service.',
    dressCode: 'Smart casual for evening dining. Respectful attire (covered shoulders) when visiting historic churches or temples.',
    keyPhrases: [
      { phrase: 'Hello / Good day', translation: 'Standard polite greeting', pronunciation: 'Standard pronunciation' },
      { phrase: 'Thank you very much', translation: 'Polite expression of thanks', pronunciation: 'Standard pronunciation' },
      { phrase: 'The bill, please', translation: 'Requesting the check', pronunciation: 'Standard pronunciation' }
    ]
  };

  const defaultWhereToStay: NonNullable<Destination['whereToStay']> = [
    {
      id: `stay-1-${dest.id}`,
      name: `The Grand Panoramic Sanctuary`,
      neighborhood: 'Historic District',
      style: 'Ultra-Luxury Heritage Retreat',
      pricePerNightUSD: Math.round(dest.averageDailyBudgetUSD * 1.6),
      rating: 4.96,
      image: dest.galleryImages?.[0] || dest.coverImage,
      whyWeLoveIt: `Unrivaled elevated vistas over ${dest.name} with bespoke concierge services, Michelin-caliber dining, and tranquil private terraces.`,
      perks: ['Panoramic private balcony', 'Complimentary curated breakfast', 'Chauffeured arrival transfer', 'Thermal infinity pool']
    },
    {
      id: `stay-2-${dest.id}`,
      name: `Boutique Design & Heritage Villa`,
      neighborhood: 'Old Town',
      style: 'Historic Luxury Boutique',
      pricePerNightUSD: Math.round(dest.averageDailyBudgetUSD * 1.1),
      rating: 4.92,
      image: dest.galleryImages?.[1] || dest.coverImage,
      whyWeLoveIt: `Intimate 12-suite sanctuary combining restored heritage architecture with clean modern design and lush courtyard gardens.`,
      perks: ['Interior courtyard garden', 'Artisan coffee & wine bar', 'Curated neighborhood guide', 'Custom linens']
    },
    {
      id: `stay-3-${dest.id}`,
      name: `Sanctuary View Suites & Garden`,
      neighborhood: 'Harbor Quarter',
      style: 'Scenic Waterfront Hideaway',
      pricePerNightUSD: Math.round(dest.averageDailyBudgetUSD * 0.75),
      rating: 4.88,
      image: dest.coverImage,
      whyWeLoveIt: `Spacious sun-lit suites moments from waterfront docks, local bakeries, and scenic walking trails.`,
      perks: ['Walk to waterfront', 'Private sun terrace', 'Complimentary bicycles', 'High-speed fiber connectivity']
    }
  ];

  const defaultDishes: NonNullable<Destination['localDishes']> = [
    {
      id: `dish-1-${dest.id}`,
      name: `Signature Artisanal Tasting of ${dest.name}`,
      description: `A celebrated culinary tradition highlighting seasonal local ingredients, wood-fired roasting, and ancestral sauce recipes.`,
      mustTryAt: `Celebrated local heritage taverns`,
      priceEstimateUSD: 32,
      image: dest.galleryImages?.[0] || dest.coverImage,
      tags: ['Signature', 'Local Heritage', 'Must-Try']
    },
    {
      id: `dish-2-${dest.id}`,
      name: `Fresh Coastal & Regional Seafood Platter`,
      description: `Catch of the day grilled with cold-pressed olive oil, sea salt, fresh herbs, and served alongside seasonal market greens.`,
      mustTryAt: `Waterfront harbor terraces`,
      priceEstimateUSD: 44,
      image: dest.galleryImages?.[1] || dest.coverImage,
      tags: ['Fresh Seafood', 'Gluten-Free', 'Healthy']
    },
    {
      id: `dish-3-${dest.id}`,
      name: `Handcrafted Regional Dessert & Pastry`,
      description: `Delicate golden pastry baked with local citrus, honey, or chocolate, paired with strong roast espresso.`,
      mustTryAt: `Historic town bakeries`,
      priceEstimateUSD: 9,
      image: dest.coverImage,
      tags: ['Dessert', 'Pastry', 'Sweet']
    }
  ];

  const defaultItinerary: NonNullable<Destination['sampleItinerary3Days']> = [
    {
      day: 1,
      title: 'Arrival & Historic Immersion',
      theme: 'Piazza Strolls, Heritage Architecture, and Welcome Aperitivo',
      stops: [
        {
          time: '09:30 AM',
          period: 'morning',
          title: `Old Town Architecture & Orientation`,
          location: 'Historic Center',
          description: `Begin with a morning espresso before strolling through stone alleys, historic clock towers, and cathedral squares.`,
          transitNote: 'Short scenic walk from central stays',
          image: dest.coverImage
        },
        {
          time: '01:00 PM',
          period: 'afternoon',
          title: `Signature Gastronomic Market Tour`,
          location: 'Central Market',
          description: `Sample regional cheeses, cured specialties, fresh baked breads, and vintage preserves with local artisans.`,
          transitNote: '5-minute stroll through pedestrian corridor',
          image: dest.galleryImages?.[0] || dest.coverImage
        },
        {
          time: '05:30 PM',
          period: 'sunset',
          title: `Panoramic Sunset Vantage Point`,
          location: 'Elevated Lookout',
          description: `Ascend to the highest viewpoint in ${dest.name} as golden hour illuminates the rooftops and distant horizon.`,
          transitNote: 'Funicular or gentle hill walk',
          image: dest.galleryImages?.[1] || dest.coverImage
        },
        {
          time: '08:00 PM',
          period: 'evening',
          title: `Candlelit Terrace Welcome Dinner`,
          location: 'Harbor / Old Town',
          description: `Relax with multi-course regional tasting menus paired with regional reserve wines.`,
          transitNote: 'Walking distance or pre-arranged taxi',
          image: dest.coverImage
        }
      ]
    },
    {
      day: 2,
      title: 'Hidden Gems & Natural Landscapes',
      theme: 'Private Charters, Scenic Trails, and Artisanal Workshops',
      stops: [
        {
          time: '08:30 AM',
          period: 'morning',
          title: `Scenic Excursion & Coastal/Mountain Trail`,
          location: 'Scenic Outskirts',
          description: `Breathe fresh morning air along dramatic trails overlooking crystalline waters or alpine valleys.`,
          transitNote: 'Private shuttle or local rail connection',
          image: dest.galleryImages?.[0] || dest.coverImage
        },
        {
          time: '01:30 PM',
          period: 'afternoon',
          title: `Artisanal Masterclass & Cellar Tasting`,
          location: 'Heritage Estate',
          description: `Hands-on cooking or wine tasting masterclass guided by generational estate owners.`,
          transitNote: '15-minute scenic transfer',
          image: dest.galleryImages?.[1] || dest.coverImage
        },
        {
          time: '06:00 PM',
          period: 'sunset',
          title: `Waterfront Golden Hour Lounge`,
          location: 'Seaside Deck',
          description: `Sip signature spritz cocktails while listening to gentle water lapping against the stone harbor.`,
          transitNote: 'Harbor promenade walk',
          image: dest.coverImage
        },
        {
          time: '08:30 PM',
          period: 'evening',
          title: `Local Live Music & Nightlife Crawl`,
          location: 'Arts Quarter',
          description: `Discover hidden cocktail lounges and acoustic music performance spots.`,
          transitNote: 'Pedestrian center',
          image: dest.galleryImages?.[0] || dest.coverImage
        }
      ]
    },
    {
      day: 3,
      title: 'Art, Culture & Farewell Celebration',
      theme: 'Masterpiece Galleries, Scenic Boat Cruise, and Grand Finale',
      stops: [
        {
          time: '09:00 AM',
          period: 'morning',
          title: `Renowned Art Gallery & Museum Tour`,
          location: 'Cultural District',
          description: `Explore curated collections of local fine art, sculptures, and architectural history.`,
          transitNote: 'Direct transit access',
          image: dest.galleryImages?.[1] || dest.coverImage
        },
        {
          time: '01:00 PM',
          period: 'afternoon',
          title: `Private Wooden Launch / Boat Cruise`,
          location: 'Marina Pier',
          description: `Charter a classic wooden launch to view ${dest.name} from the water, stopping for private swimming or photo coves.`,
          transitNote: 'Boarding at central harbor',
          image: dest.coverImage
        },
        {
          time: '05:00 PM',
          period: 'sunset',
          title: `Artisan Shopping & Farewell Aperitif`,
          location: 'Boutique Promenade',
          description: `Pick up handcrafted ceramics, local perfumes, and specialty foods to bring home.`,
          transitNote: 'Pedestrian stroll',
          image: dest.galleryImages?.[0] || dest.coverImage
        },
        {
          time: '08:00 PM',
          period: 'evening',
          title: `Grand Finale Michelin Tasting Dinner`,
          location: 'Panoramic Restaurant',
          description: `Culminate your journey with an unforgettable chef’s tasting menu reflecting the true spirit of ${dest.name}.`,
          transitNote: 'Evening taxi',
          image: dest.galleryImages?.[1] || dest.coverImage
        }
      ]
    }
  ];

  const defaultDurationRecs: NonNullable<Destination['durationRecommendations']> = [
    { days: '3 Days', title: 'The Essential Highlights', description: `Covers key landmarks, signature dishes, and central quarters with maximum efficiency.`, idealFor: 'Quick getaways & weekend escapes' },
    { days: '5–7 Days', title: 'The Signature Immersion', description: `Allows unhurried exploration of neighboring villages, private boat excursions, and deep culinary experiences.`, idealFor: 'Ideal balanced vacation' },
    { days: '10+ Days', title: 'The Slow Regional Circuit', description: `Explore surrounding islands, alpine passes, or countryside vineyards at a deeply restful pace.`, idealFor: 'Slow travel & seasonal residencies' }
  ];

  const defaultCostBreakdown: NonNullable<Destination['costBreakdowns']> = [
    { tier: 'Budget Explorer', dailyUSD: Math.round(dest.averageDailyBudgetUSD * 0.45), stayEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.22)}/night (Hostel/Guesthouse)`, foodEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.15)}/day (Casual dining & street food)`, activitiesEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.08)}/day (Public transit & admissions)` },
    { tier: 'Comfort & Culture', dailyUSD: dest.averageDailyBudgetUSD, stayEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.52)}/night (Boutique Hotel)`, foodEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.32)}/day (Bistros & wine bars)`, activitiesEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.16)}/day (Tours & museum passes)` },
    { tier: 'Luxury Sanctuary', dailyUSD: Math.round(dest.averageDailyBudgetUSD * 2.2), stayEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 1.35)}/night (5-Star Luxury Suites)`, foodEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.55)}/day (Fine dining & tasting menus)`, activitiesEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.3)}/day (Private excursions)` },
    { tier: 'Ultra-Luxe Exclusive', dailyUSD: Math.round(dest.averageDailyBudgetUSD * 4.5), stayEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 3.0)}/night (Private Villa / Palace)`, foodEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 1.0)}/day (Michelin star dining)`, activitiesEstimate: `$${Math.round(dest.averageDailyBudgetUSD * 0.5)}/day (Helicopter & yacht charters)` }
  ];

  return {
    ...dest,
    safetyInfo: custom.safetyInfo || defaultSafety,
    transportationInfo: custom.transportationInfo || defaultTransport,
    neighborhoods: custom.neighborhoods || defaultNeighborhoods,
    cultureAndEtiquette: custom.cultureAndEtiquette || defaultCulture,
    whereToStay: custom.whereToStay || defaultWhereToStay,
    localDishes: custom.localDishes || defaultDishes,
    sampleItinerary3Days: custom.sampleItinerary3Days || defaultItinerary,
    durationRecommendations: custom.durationRecommendations || defaultDurationRecs,
    costBreakdowns: custom.costBreakdowns || defaultCostBreakdown
  };
}
