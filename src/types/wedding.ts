export interface WeddingEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  muhurtam?: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  startIso: string; // e.g. 2027-02-14T19:00:00+05:30
  endIso?: string;
  imageUrl: string;
  description?: string;
}

export interface VenueHighlight {
  id: string;
  roleLabel: string;
  name: string;
  address: string;
  mapsUrl: string;
}

export interface GalleryPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  dateNote: string;
}

export interface WeddingConfig {
  tagline: string;
  groomName: string;
  brideName: string;
  coverDateShort: string;
  heroDateFull: string;
  blessingLine: string;
  familyNote: string;
  timezoneNote: string;
  countdownTargetIso: string;
  countdownLabel: string;
  footerTitle: string;
  footerSignOff: string;
  couplePortraitUrl: string;
  doorImageUrl: string;
  gopuramImageUrl: string;
  skyImageUrl?: string;
  events: WeddingEvent[];
  venues: VenueHighlight[];
  photos: GalleryPhoto[];
}

export const GENERATED_ASSETS = {
  templeDoor: './src/assets/images/temple_door_1798719313523.jpg',
  gopuramHero: './src/assets/images/gopuram_hero_1798719313560.jpg',
  yadagiriguttaArch: './src/assets/images/yadagirigutta_cutout.webp',
  celestialSky: './src/assets/images/celestial_sky_1798722682011.jpg',
  bananaLeaves: './src/assets/images/banana_leaves_frame_1798723273023.jpg',
  naturalToran: './src/assets/images/natural_toran_1798723271706.jpg',
  naturalClouds: './src/assets/images/natural_clouds_1798723271006.jpg',
  ganapathiEmblem: './src/assets/images/ganesh_icon.webp',
  templePillar: './src/assets/images/temple_pillar_1798723591355.jpg',
  lakshmiNarasimha: './src/assets/images/yadadri_idol_arch.webp',
  marigoldEvent: './src/assets/images/marigold_event_1798719313937.jpg',
  mandapWedding: './src/assets/images/mandap_wedding_1798719316395.jpg',
  couplePortrait: './src/assets/images/couple_portrait_1798719315661.jpg',
  receptionEvening: './src/assets/images/reception_evening_1798719315577.jpg',
} as const;

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  tagline: 'A sacred beginning',
  groomName: 'Anil Kumar Balla',
  brideName: 'Bhargavi Bingi',
  coverDateShort: '21 · 02 · 2027',
  heroDateFull: 'Sunday, 21 February 2027',
  blessingLine: 'Together, with the blessings of our families',
  familyNote:
    'We warmly invite you to share in our joy as we begin a lifelong journey together surrounded by love, tradition, and laughter.',
  timezoneNote: 'All times are in Indian Standard Time (IST). Ceremony timings will be updated soon.',
  countdownTargetIso: '2027-02-21T09:00:00+05:30',
  countdownLabel: 'Wedding Day · Sunday, 21 February 2027',
  footerTitle: 'Thank You',
  footerSignOff: 'With love, Anil Kumar Balla & Bhargavi Bingi',
  couplePortraitUrl: GENERATED_ASSETS.couplePortrait,
  doorImageUrl: GENERATED_ASSETS.templeDoor,
  gopuramImageUrl: GENERATED_ASSETS.yadagiriguttaArch,
  skyImageUrl: GENERATED_ASSETS.celestialSky,
  events: [
    {
      id: 'engagement',
      title: 'Engagement',
      dateLabel: 'Wednesday, 10 February 2027',
      timeLabel: 'Time to be announced',
      venueName: "Bride's Home",
      venueAddress: 'Raghunathapuram',
      mapsUrl: 'https://maps.app.goo.gl/62bzhComRe9qunpL9',
      startIso: '2027-02-10T10:30:00+05:30',
      endIso: '2027-02-10T13:30:00+05:30',
      imageUrl: GENERATED_ASSETS.couplePortrait,
      description: 'Ring ceremony and family celebrations.',
    },
    {
      id: 'haldi-pellikoduku',
      title: 'Haldi & Pellikoduku',
      dateLabel: 'Saturday, 20 February 2027',
      timeLabel: 'Time to be announced',
      venueName: "Groom's Home",
      venueAddress: 'Bricks Cyberwoods, Osman Nagar, Hyderabad',
      mapsUrl: 'https://maps.app.goo.gl/21cWtD5afyrWuMzf9',
      startIso: '2027-02-20T08:30:00+05:30',
      endIso: '2027-02-20T12:00:00+05:30',
      imageUrl: GENERATED_ASSETS.marigoldEvent,
      description: 'Morning blessings with turmeric, marigolds, and music.',
    },
    {
      id: 'haldi-pellikoothuru',
      title: 'Haldi & Pellikoothuru',
      dateLabel: 'Saturday, 20 February 2027',
      timeLabel: 'Time to be announced',
      venueName: "Bride's Home",
      venueAddress: 'Raghunathapuram',
      mapsUrl: 'https://maps.app.goo.gl/62bzhComRe9qunpL9',
      startIso: '2027-02-20T08:30:00+05:30',
      endIso: '2027-02-20T12:00:00+05:30',
      imageUrl: GENERATED_ASSETS.marigoldEvent,
      description: 'Traditional bride blessings with turmeric, jasmine, and music.',
    },
    {
      id: 'wedding',
      title: 'Marriage',
      dateLabel: 'Sunday, 21 February 2027',
      timeLabel: 'Time to be announced',
      muhurtam: '',
      venueName: 'Goura Reddy Garden Function Hall',
      venueAddress: 'Gowraipally, Telangana',
      mapsUrl: 'https://maps.app.goo.gl/6RzPGWj9hJJCoNyg9',
      startIso: '2027-02-21T09:00:00+05:30',
      endIso: '2027-02-21T14:00:00+05:30',
      imageUrl: GENERATED_ASSETS.mandapWedding,
      description: 'Sacred wedding ceremony followed by festive lunch.',
    },
  ],
  venues: [
    {
      id: 'wedding-venue',
      roleLabel: 'Marriage Venue',
      name: 'Goura Reddy Garden Function Hall',
      address: 'Gowraipally, Telangana',
      mapsUrl: 'https://maps.app.goo.gl/6RzPGWj9hJJCoNyg9',
    },
    {
      id: 'bride-home',
      roleLabel: 'Engagement & Bride Haldi',
      name: "Bride's Home",
      address: 'Raghunathapuram',
      mapsUrl: 'https://maps.app.goo.gl/62bzhComRe9qunpL9',
    },
    {
      id: 'groom-home',
      roleLabel: 'Groom Haldi',
      name: "Groom's Home",
      address: 'Bricks Cyberwoods, Osman Nagar, Hyderabad',
      mapsUrl: 'https://maps.app.goo.gl/21cWtD5afyrWuMzf9',
    },
  ],
  photos: [
    {
      id: 'photo-1',
      imageUrl: GENERATED_ASSETS.couplePortrait,
      caption: 'A quiet moment beneath the temple colonnade',
      dateNote: 'Sample Portrait',
    },
    {
      id: 'photo-2',
      imageUrl: GENERATED_ASSETS.mandapWedding,
      caption: 'Warm lamps and jasmine adorning the wedding mandapam',
      dateNote: 'Marriage · 21 Feb 2027',
    },
    {
      id: 'photo-3',
      imageUrl: GENERATED_ASSETS.marigoldEvent,
      caption: 'Golden marigolds and brass diyas for the morning blessings',
      dateNote: 'Haldi Ceremonies · 20 Feb 2027',
    },
    {
      id: 'photo-4',
      imageUrl: GENERATED_ASSETS.receptionEvening,
      caption: 'Reflections and candlelight in the heritage courtyard',
      dateNote: 'Celebrations',
    },
  ],
};

export const STORAGE_KEY = 'royal_temple_wedding_invite_v10';
