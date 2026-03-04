import { PublicStory, PublicStoryDetail } from '../model/publicStory.types';

export const MOCK_PUBLIC_STORIES: PublicStory[] = [
  {
    id: '1',
    title: 'The Last Guardian of the Crystal Realm',
    excerpt: 'In a world where magic crystals hold the power of ancient gods, one young guardian must protect the last remaining crystal from those who would use its power for evil. A tale of courage, friendship, and the burden of destiny.',
    genre: 'fantasy',
    wordCount: 8500,
    status: 'featured',
    createdAt: new Date('2026-02-28'),
    author: {
      id: 'user1',
      name: 'Elena Moonwhisper',
      avatar: undefined,
    },
    stats: {
      likes: 2543,
      bookmarks: 892,
      views: 15234,
      shares: 234,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '2',
    title: 'Echoes from the Void',
    excerpt: 'Deep space exploration takes a dark turn when the crew of the Nexus discovers a derelict ship broadcasting impossible messages from beyond known space. What they find challenges everything humanity knows about the universe.',
    genre: 'sci-fi',
    wordCount: 12000,
    status: 'published',
    createdAt: new Date('2026-02-27'),
    author: {
      id: 'user2',
      name: 'Marcus Chen',
      avatar: undefined,
    },
    stats: {
      likes: 1876,
      bookmarks: 654,
      views: 9876,
      shares: 187,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '3',
    title: 'The Clockwork Conspiracy',
    excerpt: 'Victorian London meets steampunk intrigue in this thrilling tale of a detective who uncovers a plot that could change the world forever. Gears turn, secrets unfold, and nothing is quite as it seems.',
    genre: 'mystery',
    wordCount: 9200,
    status: 'featured',
    createdAt: new Date('2026-02-26'),
    author: {
      id: 'user3',
      name: 'Thomas Ashworth',
      avatar: undefined,
    },
    stats: {
      likes: 3421,
      bookmarks: 1234,
      views: 18765,
      shares: 456,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '4',
    title: 'Hearts Across the Starlight',
    excerpt: 'When two rival space station commanders are forced to work together to survive a catastrophic malfunction, they discover that the real danger might be falling for each other.',
    genre: 'romance',
    wordCount: 6800,
    status: 'published',
    createdAt: new Date('2026-02-25'),
    author: {
      id: 'user4',
      name: 'Sophie Laurent',
      avatar: undefined,
    },
    stats: {
      likes: 4567,
      bookmarks: 1876,
      views: 23456,
      shares: 678,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '5',
    title: 'The Midnight Killer',
    excerpt: 'A serial killer stalks the rainy streets of Seattle, leaving cryptic messages at each crime scene. Detective Sarah Monroe has 48 hours to decode the pattern before the next victim is chosen.',
    genre: 'thriller',
    wordCount: 11500,
    status: 'published',
    createdAt: new Date('2026-02-24'),
    author: {
      id: 'user5',
      name: 'James Sullivan',
      avatar: undefined,
    },
    stats: {
      likes: 2987,
      bookmarks: 987,
      views: 14567,
      shares: 345,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '6',
    title: 'Whispers in the Dark Manor',
    excerpt: 'The old Blackwood Manor has been abandoned for 50 years. When a group of urban explorers enters its haunted halls, they quickly realize that some doors should never be opened.',
    genre: 'horror',
    wordCount: 7600,
    status: 'published',
    createdAt: new Date('2026-02-23'),
    author: {
      id: 'user6',
      name: 'Rachel Darkwood',
      avatar: undefined,
    },
    stats: {
      likes: 1654,
      bookmarks: 543,
      views: 8765,
      shares: 123,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '7',
    title: 'The Phoenix Expedition',
    excerpt: 'A team of treasure hunters embarks on an expedition to find the legendary Phoenix Amulet in the jungles of South America. But they are not alone in their quest, and the jungle holds dangers beyond imagination.',
    genre: 'adventure',
    wordCount: 10200,
    status: 'featured',
    createdAt: new Date('2026-02-22'),
    author: {
      id: 'user7',
      name: 'Alex Rivera',
      avatar: undefined,
    },
    stats: {
      likes: 2234,
      bookmarks: 876,
      views: 12345,
      shares: 289,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '8',
    title: 'Dragon Heir Chronicles',
    excerpt: 'Born with the mark of the ancient dragons, a young farmhand discovers they are the last heir to a throne that has been vacant for a thousand years. But claiming their birthright means facing an empire that wants them dead.',
    genre: 'fantasy',
    wordCount: 15000,
    status: 'published',
    createdAt: new Date('2026-02-21'),
    author: {
      id: 'user8',
      name: 'Kai Windrunner',
      avatar: undefined,
    },
    stats: {
      likes: 5432,
      bookmarks: 2345,
      views: 28765,
      shares: 890,
    },
    isLiked: true,
    isBookmarked: true,
  },
  {
    id: '9',
    title: 'Quantum Paradox',
    excerpt: 'A breakthrough in quantum computing accidentally creates a portal to alternate realities. Now, Dr. Sarah Chen must navigate multiple timelines to prevent a catastrophic paradox that could erase our universe from existence.',
    genre: 'sci-fi',
    wordCount: 13800,
    status: 'published',
    createdAt: new Date('2026-02-20'),
    author: {
      id: 'user9',
      name: 'David Park',
      avatar: undefined,
    },
    stats: {
      likes: 3876,
      bookmarks: 1543,
      views: 19876,
      shares: 567,
    },
    isLiked: false,
    isBookmarked: true,
  },
  {
    id: '10',
    title: 'The Disappearance at Willow Creek',
    excerpt: 'When three children vanish from the small town of Willow Creek, FBI agent Michael Cross returns to his hometown to solve the case. What he uncovers is a conspiracy that goes back decades.',
    genre: 'mystery',
    wordCount: 9800,
    status: 'published',
    createdAt: new Date('2026-02-19'),
    author: {
      id: 'user10',
      name: 'Lisa Anderson',
      avatar: undefined,
    },
    stats: {
      likes: 2765,
      bookmarks: 1098,
      views: 16543,
      shares: 398,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '11',
    title: 'Love in Binary',
    excerpt: 'A software engineer and an AI researcher fall in love while working on a revolutionary artificial intelligence project. But when their creation becomes sentient, they must question what it truly means to love and be human.',
    genre: 'romance',
    wordCount: 7200,
    status: 'published',
    createdAt: new Date('2026-02-18'),
    author: {
      id: 'user11',
      name: 'Emma Watson',
      avatar: undefined,
    },
    stats: {
      likes: 3245,
      bookmarks: 1432,
      views: 17654,
      shares: 445,
    },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '12',
    title: 'The Forgotten Island',
    excerpt: 'Shipwrecked on an uncharted island, a group of survivors discovers ancient ruins and a secret that powerful organizations would kill to keep hidden. Survival becomes secondary to escaping alive with the truth.',
    genre: 'adventure',
    wordCount: 11700,
    status: 'published',
    createdAt: new Date('2026-02-17'),
    author: {
      id: 'user12',
      name: 'Jack Morrison',
      avatar: undefined,
    },
    stats: {
      likes: 1987,
      bookmarks: 765,
      views: 10876,
      shares: 234,
    },
    isLiked: false,
    isBookmarked: false,
  },
];

// Mock story details with full content
export const MOCK_STORY_DETAILS: Record<string, PublicStoryDetail> = {
  '1': {
    ...MOCK_PUBLIC_STORIES[0],
    content: `<p>The crystal pulsed with an ethereal blue light, casting dancing shadows across the stone walls of the ancient chamber. Aria pressed her palm against its smooth surface, feeling the familiar warmth that had been her companion for the past three years.</p>

<p>"Guardian," a voice echoed through the chamber, "they're coming."</p>

<p>She turned to see Theron, her mentor, standing in the doorway. His aged face was etched with concern, the lines deeper than she remembered from yesterday. Time was running out.</p>

<p>"How many?" Aria asked, her hand instinctively moving to the sword at her hip.</p>

<p>"An entire battalion. The Dark Council has sent their best. They know this is their last chance before the Convergence."</p>

<p>The Convergence. The celestial event that occurred once every thousand years, when all the realms aligned and the crystals' power reached its peak. In three days, the Crystal of Eternity would be at its most vulnerable—and most powerful.</p>

<p>"Then we defend it with our lives," Aria said, her voice steady despite the fear coursing through her veins.</p>

<p>Theron smiled sadly. "You've grown strong, young guardian. Your parents would be proud."</p>

<p>At the mention of her parents—the previous guardians who had sacrificed themselves to protect this very crystal—Aria felt a familiar ache in her chest. She had been only ten years old when she watched them make their final stand against the Shadow King's forces.</p>

<p>Now, at twenty-three, she was the last guardian. And she would not fail.</p>`,
    chapters: [
      {
        id: 'ch1',
        title: 'Chapter 1: The Guardian\'s Burden',
        content: '<p>The crystal pulsed with an ethereal blue light...</p>',
        order: 1,
      },
      {
        id: 'ch2',
        title: 'Chapter 2: Shadows Approaching',
        content: '<p>The night was unusually quiet...</p>',
        order: 2,
      },
      {
        id: 'ch3',
        title: 'Chapter 3: The Battle Begins',
        content: '<p>Dawn broke over the Crystal Realm...</p>',
        order: 3,
      },
    ],
    tags: ['magic', 'destiny', 'sacrifice', 'epic-fantasy', 'guardians'],
    rating: 4.8,
    totalRatings: 892,
  },
  '2': {
    ...MOCK_PUBLIC_STORIES[1],
    content: `<p>Captain Eva Reyes stared at the holographic display, her mind refusing to accept what her eyes were telling her. The derelict ship floating before them shouldn't exist.</p>

<p>"Scan complete, Captain," Lieutenant Chen reported from the sensor station. "The vessel is approximately 800 years old based on hull degradation, but..."</p>

<p>"But what, Lieutenant?"</p>

<p>"The technology onboard is at least two centuries more advanced than anything we have. And there's something else—we're picking up a signal."</p>

<p>Eva leaned forward in her command chair. "What kind of signal?"</p>

<p>"It's... it's a message, Captain. In Earth Standard. Repeating every 15 seconds."</p>

<p>A chill ran down Eva's spine. Earth Standard hadn't been used in deep space communications for over 300 years. She took a deep breath. "Play it."</p>

<p>Static filled the bridge, then a voice—distorted, barely human—spoke: "We found them. They're coming. Get out. Get out while you still can. They're already here."</p>

<p>The message repeated, the same desperate warning, over and over. Eva's crew looked at her, waiting for orders. She had led them through nebula storms and hostile territory, but this was different. This was something they weren't prepared for.</p>

<p>"Prepare an away team," she ordered, her voice steady. "We're going aboard."</p>`,
    chapters: [
      {
        id: 'ch1',
        title: 'Chapter 1: Ghost Ship',
        content: '<p>Captain Eva Reyes stared at the holographic display...</p>',
        order: 1,
      },
      {
        id: 'ch2',
        title: 'Chapter 2: The Message',
        content: '<p>The airlock hissed open...</p>',
        order: 2,
      },
    ],
    tags: ['space-horror', 'mystery', 'first-contact', 'cosmic-terror'],
    rating: 4.6,
    totalRatings: 654,
  },
  '8': {
    ...MOCK_PUBLIC_STORIES[7],
    content: `<p>The mark burned. It always burned when magic was near.</p>

<p>Kael pressed his hand against his shoulder, where the dragon-shaped birthmark had branded him since birth. The village elders had told him it was just a strange coloration, nothing more. But Kael knew better. He had always known.</p>

<p>"Kael! The wheat won't harvest itself!" his father called from the fields.</p>

<p>Just another day on the farm. Just another day pretending to be ordinary. Kael grabbed his scythe and headed to the fields, trying to ignore the tingling sensation that had been growing stronger with each passing day.</p>

<p>But everything changed when the riders came.</p>

<p>They arrived at sunset—twelve warriors in black armor mounted on horses that breathed smoke. The entire village gathered as their leader dismounted, removing his helmet to reveal a scarred face and eyes that glowed with an unnatural red light.</p>

<p>"We seek the Dragon Heir," he announced, his voice carrying across the square. "The one marked by the ancient blood. Surrender them, and your village will be spared."</p>

<p>Kael's blood ran cold. His father's hand gripped his shoulder, a warning and a plea all at once. But it was too late. The mark on Kael's shoulder erupted in golden flame, visible even through his shirt.</p>

<p>The riders turned toward him as one. And Kael's ordinary life ended forever.</p>`,
    chapters: [
      {
        id: 'ch1',
        title: 'Prologue: The Mark',
        content: '<p>The mark burned. It always burned when magic was near...</p>',
        order: 1,
      },
      {
        id: 'ch2',
        title: 'Chapter 1: The Riders',
        content: '<p>They arrived at sunset...</p>',
        order: 2,
      },
      {
        id: 'ch3',
        title: 'Chapter 2: Awakening',
        content: '<p>Power surged through Kael\'s veins...</p>',
        order: 3,
      },
      {
        id: 'ch4',
        title: 'Chapter 3: Flight',
        content: '<p>The village burned behind them...</p>',
        order: 4,
      },
    ],
    tags: ['dragons', 'chosen-one', 'coming-of-age', 'magic', 'empire'],
    rating: 4.9,
    totalRatings: 2345,
  },
};

// Helper to get mock story detail
export const getMockStoryDetail = (id: string): PublicStoryDetail | undefined => {
  return MOCK_STORY_DETAILS[id] || {
    ...MOCK_PUBLIC_STORIES.find(s => s.id === id),
    content: '<p>This is a sample story content. The full story would be displayed here...</p>',
    chapters: [],
    tags: ['sample', 'demo'],
    rating: 4.5,
    totalRatings: 100,
  } as PublicStoryDetail;
};
