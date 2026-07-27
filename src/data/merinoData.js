export const HERO_STATS = [
  { label: 'GOALS', value: '128' },
  { label: 'ASSISTS', value: '64' },
  { label: 'APPEARANCES', value: '210' },
  { label: 'WIN RATE', value: '74%' },
];

export const HERO_PLAYER_IMAGE = "https://assets.arsenal.com/prod/images/square_1000_1000/7a4cb0eddeec-23-mikel-merino.png";

export const ACTION_SHOT_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuCvZzywprYO6MzJ1SQr0UDprgyeYepL-q33tiPWFAXP0Wuh88GRU6iQKjtjiGdxaEM___w18iolG0ZQi2ZIXtYTB2zYEPAiBC6DzdyHQ5tu--ovxo5i0Bjl-9p6QpOC1AyqYJ59uXLtlXa_DtaHchMbTcDghuO6VLUxKz7U6Hrs3sEwUwpMWwxXlR9XhdiYVS2e4LI13mLjku3JS6bX_qIkjMzHOK5L7sebAh3CR0u9IYMWZzb7VmtTdgdiy0vPJCHRA11TdWPGjw8";

export const GALLERY_MOMENTS = [
  {
    id: 'm1',
    title: 'Match-Winning Header vs Germany',
    category: 'Goal',
    date: 'July 5, 2024',
    opponent: 'Euro 2024 Quarter-Final',
    imageUrl: ACTION_SHOT_IMAGE,
    caption: '119th-minute dramatic header securing Spain’s spot in the UEFA Euro 2024 semi-finals before lifting the trophy.',
    featured: true,
  },
  {
    id: 'm2',
    title: 'Arsenal Debut Victory at Emirates Stadium',
    category: 'Match',
    date: 'September 2024',
    opponent: 'Premier League',
    imageUrl: HERO_PLAYER_IMAGE,
    caption: 'Dominating the midfield transition during his home debut for Arsenal Football Club.',
    featured: true,
  },
  {
    id: 'm3',
    title: 'UEFA Euro 2024 Champion',
    category: 'Trophy',
    date: 'July 14, 2024',
    opponent: 'European Championship',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    caption: 'Lifting the Henri Delaunay trophy in Berlin with the Spanish national squad.',
    featured: true,
  },
  {
    id: 'm4',
    title: 'High-Press Interception Mastery',
    category: 'Training',
    date: 'October 2024',
    opponent: 'Arsenal Training Ground',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    caption: 'Technical drills focused on spatial awareness and second-ball retention.',
    featured: false,
  },
  {
    id: 'm5',
    title: 'Copa del Rey Glory with Real Sociedad',
    category: 'Trophy',
    date: 'April 2021',
    opponent: 'Athletic Bilbao',
    imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80',
    caption: 'Player of the Match performance leading La Real to their historic Copa del Rey triumph.',
    featured: false,
  },
  {
    id: 'm6',
    title: 'Champions League Midfield Dominance',
    category: 'Match',
    date: 'November 2024',
    opponent: 'UEFA Champions League',
    imageUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=80',
    caption: 'Flawless line-breaking passes and tactical midfield control under pressure.',
    featured: false,
  },
];

export const CAREER_CLUBS = [
  {
    club: 'Arsenal FC',
    period: '2024 - Present',
    apps: 28,
    goals: 6,
    assists: 4,
    trophies: ['Premier League Contender', 'UEFA Champions League Knockouts'],
  },
  {
    club: 'Real Sociedad',
    period: '2018 - 2024',
    apps: 242,
    goals: 27,
    assists: 30,
    trophies: ['Copa del Rey 2019/20', 'UEFA Champions League Qualification'],
  },
  {
    club: 'Newcastle United',
    period: '2017 - 2018',
    apps: 25,
    goals: 1,
    assists: 1,
    trophies: ['Premier League Stint'],
  },
  {
    club: 'Borussia Dortmund',
    period: '2016 - 2017',
    apps: 9,
    goals: 0,
    assists: 0,
    trophies: ['DFB-Pokal Winner 2016/17'],
  },
  {
    club: 'CA Osasuna',
    period: '2014 - 2016',
    apps: 67,
    goals: 8,
    assists: 5,
    trophies: ['La Liga Promotion 2015/16'],
  },
];

export const HIGHLIGHT_VIDEOS = [
  {
    id: 'v1',
    title: '119th Min Winning Header vs Germany',
    competition: 'UEFA Euro 2024',
    match: 'Spain vs Germany (2-1)',
    date: 'July 5, 2024',
    duration: '02:45',
    timestamp: '118:32',
    description: 'Phenomenal leap in the penalty box to connect with Dani Olmo’s cross, sending Spain into the Euro 2024 semi-finals.',
    thumbnailUrl: ACTION_SHOT_IMAGE,
  },
  {
    id: 'v2',
    title: 'Midfield Masterclass at Emirates Stadium',
    competition: 'Premier League',
    match: 'Arsenal vs Liverpool',
    date: 'October 27, 2024',
    duration: '03:12',
    timestamp: '42:15',
    description: 'Header goal from Declan Rice’s set piece and complete control over second balls in high-octane central duel.',
    thumbnailUrl: HERO_PLAYER_IMAGE,
  },
  {
    id: 'v3',
    title: 'Copa del Rey Final MVP Display',
    competition: 'Copa del Rey',
    match: 'Real Sociedad vs Athletic Club',
    date: 'April 3, 2021',
    duration: '04:10',
    timestamp: '63:00',
    description: 'Through-ball assist to Portu leading to the decisive penalty, earning MVP honors in Basque derby final.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80',
  },
];

export const PHYSICAL_TRAITS = [
  { label: 'Height', value: '188 cm (6 ft 2 in)' },
  { label: 'Weight', value: '83 kg' },
  { label: 'Preferred Foot', value: 'Left' },
  { label: 'Position', value: 'Box-to-Box Midfielder' },
  { label: 'Squad No.', value: '#23' },
  { label: 'Nationality', value: 'Spanish (Pamplona)' },
];
