export interface CastMember {
  name: string;
  character: string;
  avatar: string;
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Episode {
  id: string;
  title: string;
  duration: string;
  description: string;
  thumbnail: string;
  episodeNumber: number;
  seasonNumber: number;
  videoUrl: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'movie' | 'show' | 'series' | 'sport' | 'livetv';
  description: string;
  thumbnail: string;
  banner: string;
  trailerUrl: string;
  videoUrl: string;
  rating: number;
  releaseYear: number;
  runtime: string;
  genres: string[];
  languages: string[];
  subtitles: string[];
  isTrending?: boolean;
  isTop10?: number;
  isPopular?: boolean;
  isLatest?: boolean;
  isAwardWinning?: boolean;
  isEditorsPick?: boolean;
  categories: string[]; // Action, Comedy, Thriller, Romance, Horror, Sci-Fi, Anime, South Indian, Hollywood, Bollywood, Kids
  cast: CastMember[];
  reviews: Review[];
  episodes?: Episode[];
  
  // Live TV specific
  channelNumber?: number;
  currentProgram?: string;
  nextProgram?: string;
  programProgress?: number; // percentage
  
  // Sports specific
  sportName?: string;
  matchStatus?: 'live' | 'upcoming' | 'completed';
  scores?: string;
  liveViewers?: string;
}

export const mockMediaItems: MediaItem[] = [
  {
    id: "cosmic-dawn",
    title: "Cosmic Dawn",
    type: "movie",
    description: "When an astrophysicist discovers a stellar anomaly in deep space, she realizes a cosmic event of epic proportions is heading directly for Earth, unlocking mysteries of ancient human origins.",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.4,
    releaseYear: 2025,
    runtime: "2h 14m",
    genres: ["Sci-Fi", "Thriller", "Adventure"],
    languages: ["English", "Hindi", "Tamil", "Telugu"],
    subtitles: ["English", "Hindi", "Spanish", "French"],
    isTrending: true,
    isTop10: 1,
    isPopular: true,
    isLatest: true,
    isAwardWinning: true,
    categories: ["Sci-Fi", "Thriller", "Hollywood"],
    cast: [
      { name: "Jessica Chastain", character: "Dr. Elena Vance", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" },
      { name: "Cillian Murphy", character: "Marcus Croft", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Mahershala Ali", character: "Director Vance", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: [
      { user: "Sarah K.", rating: 5, comment: "Absolutely breathtaking! The visual effects and scientific accuracy are incredible.", date: "2026-05-12" },
      { user: "David L.", rating: 4, comment: "A solid sci-fi film that relies on suspense rather than action. Recommended.", date: "2026-05-20" }
    ]
  },
  {
    id: "shadow-assassin",
    title: "Shadow Assassin",
    type: "movie",
    description: "An elite rogue operative is forced out of hiding when her former mentors kidnap her sister, unleashing a deadly game of cat and mouse through the high-tech neon streets of Tokyo.",
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 7.9,
    releaseYear: 2026,
    runtime: "1h 56m",
    genres: ["Action", "Thriller"],
    languages: ["English", "Japanese", "Hindi"],
    subtitles: ["English", "Hindi", "Japanese"],
    isTrending: true,
    isTop10: 2,
    isPopular: true,
    isLatest: true,
    categories: ["Action", "Thriller", "Hollywood"],
    cast: [
      { name: "Karen Fukuhara", character: "Rei 'Shadow' Sato", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
      { name: "Hiroyuki Sanada", character: "Master Shinoda", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: [
      { user: "NeoTatsu", rating: 4, comment: "Action choreography is top tier. Tokyo neon aesthetic is stunning.", date: "2026-06-01" }
    ]
  },
  {
    id: "echoes-of-silence",
    title: "Echoes of Silence",
    type: "movie",
    description: "In a world where noise is lethal, a deaf pianist must protect her family from audio-sensitive creatures while searching for a mythological sound frequency that could disable them.",
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.1,
    releaseYear: 2024,
    runtime: "1h 48m",
    genres: ["Horror", "Thriller", "Drama"],
    languages: ["English", "Spanish"],
    subtitles: ["English", "Spanish", "Hindi"],
    isTrending: false,
    isPopular: true,
    isAwardWinning: true,
    isEditorsPick: true,
    categories: ["Horror", "Thriller", "Hollywood"],
    cast: [
      { name: "Emily Blunt", character: "Evelyn Abbott", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: []
  },
  {
    id: "the-mafia-chronicles",
    title: "The Mafia Chronicles",
    type: "series",
    description: "An epic drama spanning three decades that follows the rise of a young immigrant in Mumbai who builds a massive underground financial empire, confronting rival factions and corrupt state officials.",
    thumbnail: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.8,
    releaseYear: 2025,
    runtime: "2 Seasons",
    genres: ["Crime", "Drama", "Thriller"],
    languages: ["Hindi", "English", "Marathi"],
    subtitles: ["English", "Hindi"],
    isTrending: true,
    isTop10: 3,
    isPopular: true,
    isLatest: true,
    isAwardWinning: true,
    categories: ["Thriller", "Bollywood"],
    cast: [
      { name: "Manoj Bajpayee", character: "Suryakant Shinde", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Pankaj Tripathi", character: "Guruji Lal", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: [
      { user: "Rajesh S.", rating: 5, comment: "Best Indian crime drama after Sacred Games. Amazing casting!", date: "2026-04-10" }
    ],
    episodes: [
      {
        id: "mafia-s1e1",
        title: "The Seeds of Mumbai",
        duration: "52m",
        description: "In 1985, a young Suryakant arrives in Mumbai with nothing but ambition, taking his first steps into the smuggling docks.",
        thumbnail: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=400&auto=format&fit=crop&q=80",
        episodeNumber: 1,
        seasonNumber: 1,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      },
      {
        id: "mafia-s1e2",
        title: "First Blood",
        duration: "58m",
        description: "A conflict with local gang lords forces Suryakant to make a choice that will seal his criminal fate forever.",
        thumbnail: "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=400&auto=format&fit=crop&q=80",
        episodeNumber: 2,
        seasonNumber: 1,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ]
  },
  {
    id: "laughter-therapy",
    title: "Laughter Therapy",
    type: "show",
    description: "India's top stand-up comedians come together to roast politics, relationships, corporate life, and themselves in this hilarious weekly comedy show.",
    thumbnail: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 7.6,
    releaseYear: 2026,
    runtime: "1 Season",
    genres: ["Comedy", "Reality"],
    languages: ["Hindi", "English"],
    subtitles: ["English"],
    isTrending: true,
    isTop10: 4,
    categories: ["Comedy", "Bollywood"],
    cast: [
      { name: "Zakia Khan", character: "Host", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: []
  },
  {
    id: "eternal-romance",
    title: "Eternal Romance",
    type: "movie",
    description: "Two childhood sweethearts are separated by continents and decades. A coincidental meeting in a rain-drenched London cafe rekindles their old love, testing their present commitments.",
    thumbnail: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.0,
    releaseYear: 2024,
    runtime: "2h 5m",
    genres: ["Romance", "Drama"],
    languages: ["Hindi", "English"],
    subtitles: ["English", "Hindi"],
    isTrending: false,
    isPopular: true,
    categories: ["Romance", "Bollywood"],
    cast: [
      { name: "Ranbir Kapoor", character: "Aryan Sen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Alia Bhatt", character: "Meera Bose", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: []
  },
  {
    id: "kabaddi-championship",
    title: "Pro Kabaddi: Titans vs Panthers",
    type: "sport",
    description: "Live Kabaddi action from the National League as the Bengal Titans take on the Jaipur Panthers in a high-octane battle of tackles and raids.",
    thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.5,
    releaseYear: 2026,
    runtime: "Live",
    genres: ["Kabaddi", "Sports"],
    languages: ["Hindi", "English", "Tamil", "Telugu"],
    subtitles: [],
    isTrending: true,
    isTop10: 5,
    categories: ["Sports"],
    sportName: "Kabaddi",
    matchStatus: "live",
    scores: "Titans 32 - 28 Panthers (2nd Half)",
    liveViewers: "1.2M Viewers",
    cast: [],
    reviews: []
  },
  {
    id: "cyber-punk-anime",
    title: "Neo Cyber: Rebellion",
    type: "series",
    description: "In the dystopian city of Neo-Seoul, a hacker group uncovers a cybernetic conspiracy linking city officials to illegal AI enhancements, igniting a digital and physical street rebellion.",
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.3,
    releaseYear: 2025,
    runtime: "1 Season",
    genres: ["Anime", "Sci-Fi", "Action"],
    languages: ["Japanese", "English", "Hindi"],
    subtitles: ["English", "Hindi"],
    isTrending: true,
    isTop10: 6,
    isPopular: true,
    isLatest: true,
    isEditorsPick: true,
    categories: ["Anime", "Sci-Fi", "Action"],
    cast: [
      { name: "Yuki Kaji", character: "Kenji (Voice)", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" }
    ],
    episodes: [
      {
        id: "neocyber-s1e1",
        title: "Glitch in the System",
        duration: "24m",
        description: "Kenji intercepts an encrypted file from the corporate towers, drawing the attention of heavy security drones.",
        thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80",
        episodeNumber: 1,
        seasonNumber: 1,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ],
    reviews: []
  },
  {
    id: "south-blockbuster",
    title: "Rudra: The Fire Inside",
    type: "movie",
    description: "An honest forest ranger fights a massive nexus of sandalwood smugglers and local politicians, leveraging his fierce martial skills and knowledge of the wild terrain.",
    thumbnail: "https://images.unsplash.com/photo-1601513525393-8393e5978b27?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.6,
    releaseYear: 2025,
    runtime: "2h 45m",
    genres: ["Action", "Drama"],
    languages: ["Telugu", "Tamil", "Hindi", "Malayalam", "Kannada"],
    subtitles: ["English", "Hindi"],
    isTrending: true,
    isTop10: 7,
    isPopular: true,
    categories: ["Action", "South Indian"],
    cast: [
      { name: "Allu Arjun", character: "Rudra Prasadh", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" },
      { name: "Rashmika Mandanna", character: "Shruti", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: [
      { user: "Prasad K.", rating: 5, comment: "Mass performance! Dance, dialogue delivery, and action are mindblowing.", date: "2026-02-14" }
    ]
  },
  {
    id: "kids-space-adventure",
    title: "Space Cadets: Lost in Orbit",
    type: "movie",
    description: "A funny group of cartoon animal cadets accidentally launch themselves into space and must navigate friendly aliens, asteroid fields, and cosmic puzzles to find their way home.",
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 7.2,
    releaseYear: 2024,
    runtime: "1h 22m",
    genres: ["Kids", "Animation", "Comedy"],
    languages: ["English", "Hindi", "Tamil", "Spanish"],
    subtitles: ["English"],
    isTrending: false,
    categories: ["Kids", "Anime"],
    cast: [
      { name: "Tara Strong", character: "Rocket Squirrel (Voice)", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" }
    ],
    reviews: []
  },
  {
    id: "news-channel-1",
    title: "Global Pulse 24/7",
    type: "livetv",
    description: "Stay updated with global breaking news, expert panels, market updates, and live analysis from journalists across major political capitals.",
    thumbnail: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 7.0,
    releaseYear: 2026,
    runtime: "Live",
    genres: ["News", "Live"],
    languages: ["English"],
    subtitles: [],
    categories: ["Live TV"],
    channelNumber: 101,
    currentProgram: "World News Hour with Clara Jenkins",
    nextProgram: "Global Financial Markets Update",
    programProgress: 45,
    cast: [],
    reviews: []
  },
  {
    id: "hbo-movies-mock",
    title: "Aether Cinema Live",
    type: "livetv",
    description: "Non-stop curated cinematic classics, Hollywood blockbusters, and award-winning short films streaming live for subscribers.",
    thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.2,
    releaseYear: 2026,
    runtime: "Live",
    genres: ["Movies", "Entertainment"],
    languages: ["English", "Hindi"],
    subtitles: ["English"],
    categories: ["Live TV"],
    channelNumber: 204,
    currentProgram: "Interstellar Journey (Movie of the Month)",
    nextProgram: "Behind the Scenes: Director's Cut",
    programProgress: 70,
    cast: [],
    reviews: []
  },
  {
    id: "cricket-match-mock",
    title: "India vs Australia T20",
    type: "sport",
    description: "High-octane T20 cricket clash from the packed MCG stadium. India seeks redemption against the powerful Australian batting lineup.",
    thumbnail: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1540747737956-37872404a8de?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 9.1,
    releaseYear: 2026,
    runtime: "Live",
    genres: ["Cricket", "Sports"],
    languages: ["English", "Hindi", "Kannada", "Telugu"],
    subtitles: [],
    isTrending: true,
    isTop10: 8,
    isPopular: true,
    categories: ["Sports"],
    sportName: "Cricket",
    matchStatus: "live",
    scores: "IND: 172/4 (18.2 Overs) | AUS: 168/7 (20.0 Overs)",
    liveViewers: "4.8M Viewers",
    cast: [],
    reviews: []
  },
  {
    id: "premier-league-football",
    title: "London Derby: Chelsea vs Arsenal",
    type: "sport",
    description: "Live from Stamford Bridge, Chelsea hosts cross-town rivals Arsenal in a match that will determine the final top 4 standings.",
    thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.7,
    releaseYear: 2026,
    runtime: "Upcoming",
    genres: ["Football", "Sports"],
    languages: ["English", "Spanish"],
    subtitles: [],
    categories: ["Sports"],
    sportName: "Football",
    matchStatus: "upcoming",
    scores: "Starts in 2 hours (20:00 IST)",
    cast: [],
    reviews: []
  },
  // Kids content
  {
    id: "kids-dino-park",
    title: "Dino Friends: Big Island",
    type: "movie",
    description: "An animated, colorful story about three baby dinosaurs who go on an expedition to find the magical golden leaf on top of the volcanos.",
    thumbnail: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1473116763269-25541579ffbe?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 7.5,
    releaseYear: 2025,
    runtime: "1h 10m",
    genres: ["Kids", "Adventure"],
    languages: ["English", "Hindi"],
    subtitles: ["English"],
    categories: ["Kids"],
    cast: [],
    reviews: []
  },
  {
    id: "kids-little-chef",
    title: "Milo's Magical Kitchen",
    type: "series",
    description: "Follow Milo the Bear as he cooks magical recipes that make you float, speak code, or run fast. A fun show teaching kids basic kitchen values and kindness.",
    thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.0,
    releaseYear: 2026,
    runtime: "1 Season",
    genres: ["Kids", "Comedy"],
    languages: ["English", "Hindi", "French"],
    subtitles: ["English"],
    categories: ["Kids"],
    cast: [],
    episodes: [
      {
        id: "milo-s1e1",
        title: "The Floating Pancakes",
        duration: "12m",
        description: "Milo uses a secret star dust spice to bake floating pancakes, but he forgets to hold them down!",
        thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&auto=format&fit=crop&q=80",
        episodeNumber: 1,
        seasonNumber: 1,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ],
    reviews: []
  },
  // Horror content
  {
    id: "haunted-manor",
    title: "The Whispers of Blackwood",
    type: "movie",
    description: "A paranormal investigative team sets up cameras in a remote British manor with a dark Victorian history, unaware that the malevolent entity inside feeds on human sanity.",
    thumbnail: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 6.8,
    releaseYear: 2025,
    runtime: "1h 42m",
    genres: ["Horror", "Mystery"],
    languages: ["English"],
    subtitles: ["English", "Hindi"],
    categories: ["Horror", "Hollywood"],
    cast: [],
    reviews: []
  },
  // Comedy content
  {
    id: "corporate-madness",
    title: "App Developers: The Startup",
    type: "series",
    description: "Four quirky programmers and a clueless manager attempt to launch an OTT streaming service with zero budget, leading to database crashes, office rivalries, and investor pitches gone horribly wrong.",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.5,
    releaseYear: 2026,
    runtime: "1 Season",
    genres: ["Comedy", "Drama"],
    languages: ["English", "Hindi"],
    subtitles: ["English"],
    isEditorsPick: true,
    categories: ["Comedy", "Hollywood"],
    cast: [
      { name: "Martin Starr", character: "Gilfoyle (Mock)", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" }
    ],
    episodes: [
      {
        id: "startup-e1",
        title: "Pitch to the Angels",
        duration: "28m",
        description: "The team builds a demo in one night, but the server catches fire right as the pitch begins.",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&auto=format&fit=crop&q=80",
        episodeNumber: 1,
        seasonNumber: 1,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ],
    reviews: []
  },
  // Thriller
  {
    id: "silent-witness",
    title: "Silent Witness",
    type: "movie",
    description: "A blind programmer overhears a high-profile assassination plot next door using a custom smart-home listening device, and must run a digital race to report the murder before being hunted down.",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 7.8,
    releaseYear: 2025,
    runtime: "1h 51m",
    genres: ["Thriller", "Action"],
    languages: ["English", "Hindi"],
    subtitles: ["English"],
    isTop10: 9,
    categories: ["Thriller", "Action"],
    cast: [],
    reviews: []
  },
  // Sci-Fi
  {
    id: "neon-grid",
    title: "Neon Grid: 2099",
    type: "movie",
    description: "An AI designer is sucked into his own quantum operating grid and must navigate lethal holographic arenas, rogue system modules, and his own digital conscience to escape.",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.3,
    releaseYear: 2026,
    runtime: "2h 2m",
    genres: ["Sci-Fi", "Action"],
    languages: ["English"],
    subtitles: ["English", "Hindi", "Japanese"],
    isTrending: true,
    isTop10: 10,
    categories: ["Sci-Fi", "Hollywood"],
    cast: [],
    reviews: []
  },
  // South Indian
  {
    id: "saaho-replica",
    title: "KGF: Chapter Red",
    type: "movie",
    description: "In the gold mines of South India, a powerful warrior rises to defend the local workers from greedy corporate empires, igniting an explosive labor war.",
    thumbnail: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.9,
    releaseYear: 2025,
    runtime: "2h 55m",
    genres: ["Action", "Drama"],
    languages: ["Kannada", "Hindi", "Tamil", "Telugu", "Malayalam"],
    subtitles: ["English", "Hindi"],
    isTrending: true,
    isPopular: true,
    isAwardWinning: true,
    categories: ["Action", "South Indian"],
    cast: [],
    reviews: []
  },
  // Bollywood
  {
    id: "shahrukh-mock",
    title: "Pathaan: The Rebel Code",
    type: "movie",
    description: "A charismatic retired RAW agent is called back to retrieve a hijacked nuclear trigger system, tracking the villain across freezing Russian peaks to hot Dubai deserts.",
    thumbnail: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=600&auto=format&fit=crop&q=80",
    banner: "https://images.unsplash.com/photo-1492446845049-9c50cc313f00?w=1600&auto=format&fit=crop&q=80",
    trailerUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 8.0,
    releaseYear: 2024,
    runtime: "2h 30m",
    genres: ["Action", "Thriller"],
    languages: ["Hindi", "English"],
    subtitles: ["English"],
    isPopular: true,
    categories: ["Action", "Bollywood"],
    cast: [],
    reviews: []
  }
];

export const trendingSearches = [
  "Cosmic Dawn",
  "Rudra: The Fire Inside",
  "India vs Australia Live Score",
  "Sci-Fi Space Movies",
  "KGF: Chapter Red",
  "Pro Kabaddi Live Stream",
  "Dino Friends Kids"
];

export const genresList = [
  "Action", "Comedy", "Thriller", "Romance", "Horror", "Sci-Fi", "Anime", "Sports", "News", "Kids"
];

export const languagesList = [
  "English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam", "Japanese", "Spanish"
];
