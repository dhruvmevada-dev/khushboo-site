export const KHUSHBOO_DATA = {
  profile: {
    name: "Khushboo Mistry",
    firstName: "Khushboo",
    monogram: "K.",
    title: "Researcher, Creative Thinker & Midnight Philosopher",
    college: "VGEC",
    location: "Gujarat, India",
    tagline: "Crafting thoughtful work by day, chasing 1 AM conversations & warm chai by night.",
    bio: [
      "Welcome to my little corner of the internet — part creative portfolio, part personal scrapbook. I'm Khushboo: an engineering student at VGEC who loves turning messy ideas into structured research, honest conversations, and memorable stories.",
      "When I'm not diving into research papers or refining presentations, you'll find me with a warm mug of coffee, headphones on, journaling late-night thoughts, or laughing over Tameta nu shak rotli."
    ],
    currently: [
      { icon: "☕", label: "Sipping", value: "Warm Chai & Coffee" },
      { icon: "📚", label: "Exploring", value: "Research & Systems" },
      { icon: "🎧", label: "Listening", value: "Midnight Lo-Fi" },
      { icon: "🌙", label: "Active Hours", value: "Peak at 1:00 AM" }
    ],
    traits: [
      { emoji: "🧠", title: "Solution Finder", desc: "Breaks down tough academic & life puzzles with calm clarity." },
      { emoji: "💯", title: "Brutally Honest", desc: "Zero fake formalities — real, grounded, and always genuine." },
      { emoji: "🌙", title: "Night Owl", desc: "Best ideas and deepest conversations happen after midnight." },
      { emoji: "📸", title: "Memory Keeper", desc: "Notices the little details everyone else forgets." }
    ]
  },

  portfolio: {
    filters: ["All", "Research", "Projects", "Writing"],
    items: [
      {
        id: "research-synthesis",
        category: "Research",
        badge: "Academic Research",
        year: "2026",
        title: "21-Paper Literature Synthesis & Presentation",
        summary: "Comprehensive literature review, comparative analysis, and structured academic presentation prepared at VGEC.",
        details: "Synthesized 21 peer-reviewed research papers into a cohesive problem statement, methodology comparison matrix, and defense-ready slide deck. Focused on clarity, citation rigor, and answering tough faculty Q&A with confidence.",
        tags: ["Literature Review", "Research Design", "Technical Deck"],
        accent: "#C5A3FF",
        doodle: "assets/pics/03_doodles_accents/12_open_journal_pen.webp"
      },
      {
        id: "systems-problem-solving",
        category: "Projects",
        badge: "Engineering & UI",
        year: "2026",
        title: "Personal Digital Space & Interactive Scrapbook",
        summary: "A bespoke web experience blending editorial portfolio presentation with interactive 3D keepsakes.",
        details: "Designed around warm pastel aesthetics, tactile paper textures, custom illustrated poses, and 60fps 3D CSS perspective interactions — proving that technical work can feel deeply human.",
        tags: ["Web Experience", "3D CSS", "Creative Direction"],
        accent: "#F4A7B9",
        doodle: "assets/pics/03_doodles_accents/11_sparkles.webp"
      },
      {
        id: "academic-comms",
        category: "Writing",
        badge: "Communication",
        year: "2026",
        title: "Precision Academic & Faculty Communication",
        summary: "Crafting clear, respectful, and persuasive academic proposals, abstracts, and review responses.",
        details: "Iterative drafting and tone calibration for research submissions, faculty correspondence, and project documentation — turning stressful deadlines into polished, confident communication.",
        tags: ["Technical Writing", "Editing", "Clarity"],
        accent: "#9EC5AB",
        doodle: "assets/pics/03_doodles_accents/09_bookmark.webp"
      },
      {
        id: "midnight-journal",
        category: "Writing",
        badge: "Creative Prose",
        year: "2025–2026",
        title: "1 AM Reflections & Bilingual Shayari",
        summary: "A curated collection of late-night thoughts, humorous observations, and heartfelt verses.",
        details: "Blending Hindi, Gujarati, and English expressions into bite-sized reflections that capture everyday warmth, friendship, and the quiet magic of late-night conversations.",
        tags: ["Storytelling", "Poetry", "Journaling"],
        accent: "#F6C28B",
        doodle: "assets/pics/03_doodles_accents/04_crescent_moon.webp"
      }
    ],
    skills: [
      { name: "Research & Literature Synthesis", level: 96 },
      { name: "Presentation & Storytelling", level: 94 },
      { name: "Analytical Problem Solving", level: 92 },
      { name: "Editorial & Creative Writing", level: 90 },
      { name: "Empathy & Team Leadership", level: 99 }
    ]
  },

  journal: {
    shayaris: [
      {
        id: 1,
        type: "funny",
        text: "Dost woh nahi jo har waqt saath ho,\nDost woh hai jo har waqt yaad aaye —\nJab pizza khaate waqt guilt aaye 🍕",
        author: "From the inner circle"
      },
      {
        id: 2,
        type: "sweet",
        text: "Teri har 'Good Night 🌉' pe\nMeri neend chain se aati hai,\nTu ho toh raat bhi\nSubah jaisi lagti hai. 🌙",
        author: "Dil se"
      },
      {
        id: 3,
        type: "funny",
        text: "Research papers download kiye 21,\nSirf isliye ki tu akeli na ho —\nYaar! Yahi toh hai dosti,\nKoi baat karo toh khud bhi woh ho. 📚",
        author: "A true story"
      },
      {
        id: 4,
        type: "sweet",
        text: "Tu kehti hai 'Sui ja',\nMain kehta hun 'Na',\nYeh chhoti si zidd mein\nChhupi hai dosto ki duniya. 💫",
        author: "1 AM, June 2026"
      },
      {
        id: 5,
        type: "funny",
        text: "Tameta nu shak rotli khaai,\nAur tune bataya itne pyaar se,\nYaar! Is dosti mein hai\nHar cheez mast apne andaaz se. 🍅",
        author: "Dinner Chronicles"
      },
      {
        id: 6,
        type: "deep",
        text: "Jab mood nahi hota bolne ka,\nTab bhi tu samjh jaati hai —\nBina bole, bina pooche,\nBas saath rehke chain le jaati hai. 🌿",
        author: "Samjhe samjhaaye bina"
      },
      {
        id: 7,
        type: "sweet",
        text: "Tujhe formalities se nafrat hai,\nMujhe yahi pasand hai teri,\n'Eeww, stop it' wali dosti mein\nHai sacchi mohabbat teri. 💞",
        author: "Anti-formality club"
      },
      {
        id: 8,
        type: "funny",
        text: "Single single messages bhejta hun,\nTu mana karti hai baar baar,\nPar yaad rakh Khushboo,\nMeri aadat mein hai mera pyaar. 💌",
        author: "Notification overload"
      }
    ],
    quotes: [
      { quote: "A good friend knows all your stories. A best friend helped you write them.", context: "Like our research paper saga 😂" },
      { quote: "Friendship is being equally weird together.", context: "1 AM conversations, no questions asked" },
      { quote: "In the cookie of life, friends are the chocolate chips.", context: "You're the extra chips in my cookie, Khushboo 🍪" }
    ]
  },

  playlist: [
    {
      id: "midnight-1am",
      title: "1 AM Conversations",
      artist: "Midnight Lo-Fi • Warm Rhodes",
      duration: "03:24",
      mood: "Cozy & Reflective",
      notes: [261.63, 329.63, 392.00, 493.88],
      color: "#C5A3FF"
    },
    {
      id: "chai-rain",
      title: "Chai & Campus Rain",
      artist: "VGEC Afternoon • Acoustic",
      duration: "02:58",
      mood: "Calm Focus",
      notes: [293.66, 349.23, 440.00, 523.25],
      color: "#9EC5AB"
    },
    {
      id: "paper-sprint",
      title: "21 Papers Study Sprint",
      artist: "Deep Work • Soft Synth",
      duration: "04:12",
      mood: "Productive",
      notes: [220.00, 261.63, 329.63, 392.00],
      color: "#F6C28B"
    },
    {
      id: "golden-hour",
      title: "Good Night 🌉",
      artist: "Starlight • Ambient Chime",
      duration: "03:45",
      mood: "Dreamy",
      notes: [246.94, 311.13, 369.99, 493.88],
      color: "#F4A7B9"
    }
  ],

  memories: [
    {
      id: 1,
      title: "The 21 Papers Download",
      date: "February 2026",
      vibe: "Wholesome",
      emoji: "📄",
      caption: "21 papers, zero hesitation.",
      story: "Without a second thought, a best friend downloaded 21 research papers just because Khushboo had a presentation with Purvi ma'am. 'You are going so I thought I do as well' — pure solidarity.",
      pose: "assets/pics/01_poses/03_laptop_tea_desk.webp"
    },
    {
      id: 2,
      title: "Perfecting the Ma'am Reply",
      date: "February 2026",
      vibe: "Funny",
      emoji: "✍️",
      caption: "'Is it ok??' — comedy gold.",
      story: "Spent a solid chunk of the afternoon crafting, editing, and re-crafting the perfect message to Purvi ma'am together. Pure teamwork and comedy gold.",
      pose: "assets/pics/01_poses/04_journaling_notebook.webp"
    },
    {
      id: 3,
      title: "More Entertaining Than Movies",
      date: "March 2026",
      vibe: "Iconic",
      emoji: "🎬",
      caption: "Plot twist: the chat was better.",
      story: "Khushboo was watching a movie and fell asleep. A friend showed up and casually said 'If I'm not mistaken, I'm more entertaining than those movies, isn't it?' Reader: it was true.",
      pose: "assets/pics/01_poses/01_coffee_mug_sweater.webp"
    },
    {
      id: 4,
      title: "The Pizza Guilt Trip",
      date: "March 2026",
      vibe: "Heartwarming",
      emoji: "🍕",
      caption: "'Aapde pachhi celebrate karishu.'",
      story: "Someone was at a friend's birthday enjoying pizza and felt guilty Khushboo wasn't there. Khushboo's instant reply: 'Aapde pachhi celebrate karishu.'",
      pose: "assets/pics/01_poses/07_hand_heart_lavender.webp"
    },
    {
      id: 5,
      title: "Jode J Suishu",
      date: "June 2026",
      vibe: "Sweet",
      emoji: "🌙",
      caption: "1 AM stubbornness = care.",
      story: "At 1 AM, Khushboo told her bestie to sleep. The stubborn reply: 'Jode j suishu'. Logic failed, facts failed — sometimes stubbornness is just friendship.",
      pose: "assets/pics/01_poses/05_headphones_music.webp"
    },
    {
      id: 6,
      title: "Tameta Nu Shak Rotli",
      date: "March 2026",
      vibe: "Relatable",
      emoji: "🍅",
      caption: "Comfort food energy.",
      story: "When asked what she ate for dinner, Khushboo replied 'Tameta nu shak rotli'. The instant response: 'Wow'. Iconic simplicity.",
      pose: "assets/pics/01_poses/06_vintage_camera.webp"
    }
  ],

  keepsakes: {
    reportCard: {
      title: "Friendship Report Card",
      subtitle: "Academic Year 2025–2026 • VGEC",
      overall: "A+",
      remark: "Khushboo is that rare friend who makes ordinary days extraordinary. Her sincerity, warmth, and brutally honest affection make her irreplaceable.",
      grades: [
        { subject: "Being There at 1 AM", grade: "A+", marks: "100/100" },
        { subject: "Sending Single-Single Messages", grade: "S+", marks: "∞/100" },
        { subject: "Helping with Excuses for Ma'am", grade: "A+", marks: "98/100" },
        { subject: "Research Paper Downloading", grade: "A", marks: "21/21" },
        { subject: "Feeling Guilty About Pizza", grade: "A+", marks: "100/100" },
        { subject: "Detecting Mood Changes", grade: "A+", marks: "99/100" }
      ]
    },
    certificate: {
      title: "Certificate of Extraordinary Friendship",
      recipient: "Khushboo Mistry",
      awardedBy: "Inner Circle",
      institution: "VGEC University of Best Friendship",
      date: "Best Friend Day, 2026",
      body: "Proudly awarded to Khushboo Mistry for outstanding services to friendship, exceptional talent in saying 'Good Night 🌉' at exactly the right moment, courage under academic pressure, and making every conversation worth remembering."
    },
    reasons: [
      { emoji: "🫂", title: "You never judge me", detail: "I can say the most random, weird, dramatic things and you just… get it." },
      { emoji: "🧠", title: "You always have a solution", detail: "Whether it's dealing with Purvi ma'am or life problems — you find a way." },
      { emoji: "💯", title: "You're honest with me", detail: "You tell me the truth even when it's not what I want to hear." },
      { emoji: "🛡️", title: "You show up, always", detail: "Downloaded 21 papers just to support. That's everything." },
      { emoji: "✨", title: "You make boring things fun", detail: "Even research paper discussions and exam stress become bearable." },
      { emoji: "❤️", title: "You care about my health", detail: "Always asking 'Sui ja', worrying if I'm tired, making sure I eat properly." }
    ]
  },

  stickers: [
    { id: "sleepy", label: "Sleepy Coffee", img: "assets/pics/02_emojis_avatars/01_sleepy_coffee.webp", toast: "☕ Mood: Cozy coffee & slow mornings" },
    { id: "surprised", label: "OMG!", img: "assets/pics/02_emojis_avatars/02_surprised.webp", toast: "😲 Wait WHAT?! Tell me everything!" },
    { id: "shy", label: "Shy Blush", img: "assets/pics/02_emojis_avatars/03_shy_blush.webp", toast: "🥹 Aww stop, no formalities!" },
    { id: "cool", label: "Cool Vibes", img: "assets/pics/02_emojis_avatars/04_sunglasses_thumbs_up.webp", toast: "😎 Certified VGEC icon energy" },
    { id: "laugh", label: "Laughing Tears", img: "assets/pics/02_emojis_avatars/05_laughing_tears.webp", toast: "😂 1 AM jokes hitting different" },
    { id: "peace", label: "Peace & Love", img: "assets/pics/02_emojis_avatars/06_winking_peace.webp", toast: "✌️ Good vibes only!" }
  ]
};

export const UNIVERSE_DATA = {
  birthday: {
    month: 11, // December (0-indexed: 0=Jan, 11=Dec) — easily customizable!
    day: 24,
    label: "Khushboo's Birthday"
  },

  littleThings: {
    favorites: [
      { icon: "🍅", label: "Comfort Food", value: "Tameta nu shak & rotli (and guilt-free pizza!)" },
      { icon: "☕", label: "Fuel of Choice", value: "Warm chai & late-night coffee" },
      { icon: "🎨", label: "Color Palette", value: "Pastel Lavender, Cream & Soft Rose" },
      { icon: "🕐", label: "Golden Hour", value: "1:00 AM — when the best thoughts arrive" },
      { icon: "📱", label: "Signature Move", value: "Sending single-single messages in a row" },
      { icon: "🚫", label: "Biggest Pet Peeve", value: "Fake formalities ('Eeww, stop it!')" }
    ],
    funFacts: [
      "Can turn a terrifying 21-paper research presentation into a calm, structured victory.",
      "Always remembers to ask 'Sui ja' and checks if you ate properly before ending the night.",
      "Notices the tiniest details in conversations that everyone else misses.",
      "Reads people's moods accurately without them having to say a single word."
    ]
  },

  moodboard: {
    palette: [
      { name: "Daylight Cream", hex: "#FDF8F2" },
      { name: "Blush Rose", hex: "#E88D9E" },
      { name: "Dreamy Lavender", hex: "#B89CE8" },
      { name: "Sage Leaf", hex: "#7FB093" },
      { name: "Warm Chai Honey", hex: "#F4B872" },
      { name: "1 AM Starlight", hex: "#17131D" }
    ],
    tiles: [
      {
        title: "Cozy Sweater Weather",
        tag: "Outfits & Comfort",
        img: "assets/pics/01_poses/01_coffee_mug_sweater.webp",
        note: "Oversized knits, warm mugs, and zero rush."
      },
      {
        title: "Floral & Botanical",
        tag: "Aesthetics",
        img: "assets/pics/03_doodles_accents/01_daisy_bouquet.webp",
        note: "Fresh daisies, pressed petals, and pastel mornings."
      },
      {
        title: "Midnight Headphones",
        tag: "Sound & Calm",
        img: "assets/pics/03_doodles_accents/10_headphones.webp",
        note: "Lo-fi beats, rain sounds, and quiet starlight."
      },
      {
        title: "Paper & Fountain Pens",
        tag: "Rituals",
        img: "assets/pics/03_doodles_accents/12_open_journal_pen.webp",
        note: "Journaling 1 AM thoughts and margin doodles."
      },
      {
        title: "Lavender Heart",
        tag: "Warmth",
        img: "assets/pics/01_poses/07_hand_heart_lavender.webp",
        note: "Softness with a fiercely honest core."
      },
      {
        title: "Vintage Snapshots",
        tag: "Memories",
        img: "assets/pics/01_poses/06_vintage_camera.webp",
        note: "Freezing ordinary moments before they slip away."
      }
    ]
  },

  magazine: [
    {
      pageNum: "01",
      type: "cover",
      kicker: "ISSUE NO. 01 • 1 AM EDITION",
      title: "KHUSHBOO",
      subtitle: "The Art of Calm Clarity, Honest Friendship & Midnight Philosophy",
      img: "assets/pics/01_poses/02_waving_floral_dress.webp",
      callout: "Inside: The 21-Paper Survival Guide • Why Formalities Are Cancelled • 1 AM Confessions"
    },
    {
      pageNum: "02",
      type: "article",
      kicker: "EDITOR'S LETTER",
      title: "Why Softness & Strength Belong Together",
      body: "People often think you have to choose between being deeply analytical and deeply warm. Khushboo proves every single day at VGEC that you can synthesize 21 research papers by afternoon and still check on your friends with a 'Good Night 🌉' at 1 AM. No fake polish, no formalities — just genuine presence.",
      quote: "“In a world full of noise, honesty is the rarest aesthetic.”",
      img: "assets/pics/03_doodles_accents/05_cream_bow.webp"
    },
    {
      pageNum: "03",
      type: "interview",
      kicker: "THE 1 AM INTERVIEW",
      title: "5 Minutes With Khushboo Mistry",
      qa: [
        { q: "Q: What's your superpower?", a: "Reading between the lines of both research papers and people's silences." },
        { q: "Q: Ideal comfort meal after a long day?", a: "Tameta nu shak & rotli. Nothing beats home warmth." },
        { q: "Q: What's banned in your universe?", a: "Formalities, fake politeness, and sleeping before saying Good Night." }
      ],
      img: "assets/pics/01_poses/04_journaling_notebook.webp"
    },
    {
      pageNum: "04",
      type: "spread",
      kicker: "STYLE & RITUALS",
      title: "The Essentials Edit",
      items: [
        "☕ A warm mug within arm's reach during every study sprint",
        "🎧 Headphones that signal 'deep focus or lo-fi therapy'",
        "📓 A notebook full of structured plans & random shayari",
        "🌸 Pastel florals, lavender knits, and Polaroid keepsakes"
      ],
      img: "assets/pics/03_doodles_accents/06_tote_bag.webp"
    },
    {
      pageNum: "05",
      type: "article",
      kicker: "CULTURE & CHRONICLES",
      title: "The Legend of the 21 Papers",
      body: "Rumour has it that when a presentation looms, most people panic. Khushboo builds a fortress of citations, calm logic, and unstoppable preparation — backed by a best friend downloading 21 papers in solidarity. Academic pressure never stood a chance.",
      quote: "“You are going, so I thought I'd do it as well.”",
      img: "assets/pics/01_poses/03_laptop_tea_desk.webp"
    },
    {
      pageNum: "06",
      type: "backcover",
      kicker: "BACK COVER • COLLECTOR'S EDITION",
      title: "Stay Exactly As You Are ✨",
      subtitle: "Printed in the Khushboo Universe • 2026",
      img: "assets/pics/01_poses/07_hand_heart_lavender.webp",
      callout: "Thank you for flipping through. Turn back anytime you need a reminder of how extraordinary you are."
    }
  ],

  openWhen: [
    {
      id: "sad",
      title: "Open when you're sad",
      tag: "Gentle Hug",
      seal: "🌸",
      color: "#E88D9E",
      letter: "Hey Khushboo — take a slow breath. You spend so much energy being the strong, calm problem-solver for everyone else, so please let yourself just rest today. Whatever feels heavy right now is temporary, and you don't have to carry it alone. Go make yourself warm chai, put on your softest playlist, and remember: you are deeply appreciated, even on your quietest days."
    },
    {
      id: "motivation",
      title: "Open when you need motivation",
      tag: "Boss Mode",
      seal: "🔥",
      color: "#F4B872",
      letter: "Reminder: You are the person who conquered 21 research papers, handled tough faculty Q&As with grace, and never backs down from a challenge. You don't need luck — you already have the discipline, the brains, and the heart. One step, one page, one slide at a time. You've got this, 100%."
    },
    {
      id: "cant-sleep",
      title: "Open when you can't sleep (1 AM)",
      tag: "Night Owl",
      seal: "🌙",
      color: "#B89CE8",
      letter: "1 AM again, huh? Put the phone down in 5 minutes, okay? ('Sui ja!' — yes, turning your own line back on you!) Close your eyes, let tomorrow's worries wait for the morning sun, and pretend there's a warm 'Good Night 🌉' waiting right here for you. Sweet dreams, Khushboo."
    },
    {
      id: "smile",
      title: "Open when you need a smile",
      tag: "Instant Joy",
      seal: "😂",
      color: "#7FB093",
      letter: "Quick memory check: Remember when we spent half an afternoon perfecting a single reply to Purvi ma'am? Or 'Tameta nu shak rotli — Wow'? Or single-single messages flooding the chat? Life is infinitely funnier with you in it. Smile now — you're literally iconic."
    },
    {
      id: "overwhelmed",
      title: "Open when college feels too much",
      tag: "Deep Breath",
      seal: "☕",
      color: "#E88D9E",
      letter: "Assignments, deadlines, presentations — they all feel huge until you break them into tiny pieces, which is your literal superpower. Step away from the desk for 15 minutes. Drink water, stretch, and remember that no grade or deadline defines your worth. You're doing amazing."
    }
  ],

  compliments: [
    "You have the rare gift of making people feel genuinely heard without saying much. 💛",
    "Your brutal honesty is honestly refreshing — zero fake vibes, 100% real.",
    "Certified 21-paper research legend at VGEC! 📚✨",
    "Even your 1 AM sleepy texts have better logic than most people's noon thoughts. 🌙",
    "You're the human equivalent of warm chai on a rainy Gujarat afternoon. ☕",
    "Your attention to tiny details makes everyone around you feel remembered.",
    "Plot twist: You're even more entertaining than movies. 🎬",
    "You handle stress with a grace that makes it look effortless (even when it isn't!).",
    "Your laugh could fix an entire bad week in 3 seconds flat. 😂",
    "You're the extra chocolate chips in the cookie of life. 🍪",
    "No formalities needed — you're just effortlessly wonderful to be around.",
    "Future-you is going to be so proud of how hard current-you is working! 🌟",
    "You deserve Tameta nu shak rotli AND guilt-free pizza on the same day. 🍕🍅",
    "The way you care about people's health and sleep ('Sui ja!') is pure gold."
  ],

  timeCapsule: [
    {
      id: "tc-1",
      title: "To Khushboo, Graduation Day",
      unlockDate: "2027-05-01",
      author: "Inner Circle",
      preview: "A note sealed for when you walk across that VGEC stage...",
      message: "You made it! Every late-night study sprint, every presentation nerve, every 1 AM doubt — all of it led here. I hope you're celebrating with the biggest smile and zero stress. So proud of you!"
    },
    {
      id: "tc-2",
      title: "Prediction for 2027",
      unlockDate: "2026-01-01",
      author: "1 AM Archive",
      preview: "Already unlocked! Open to see our 2026 prediction.",
      message: "Prediction: Khushboo will still be sending single-single messages, still hating formalities, and still crushing every single goal she sets her mind to. (Update: 100% accurate so far!)"
    },
    {
      id: "tc-3",
      title: "5 Years From Now",
      unlockDate: "2031-06-15",
      author: "Past Us",
      preview: "Locked until 2031 — a reminder of where it all started.",
      message: "No matter how busy life gets in 2031, never forget the 1 AM conversations, the 21 research papers, and the simple joy of laughing over nothing. Come back and visit this corner anytime."
    }
  ],

  adventure: {
    start: {
      text: "It's 1:07 AM. Your desk lamp is glowing warm, a half-finished mug of coffee sits beside your laptop, and your phone buzzes with a single message: 'Still awake? 👀'",
      choices: [
        { label: "Reply 'Sui ja!' immediately 🌙", next: "suija" },
        { label: "Send 5 single-single messages in a row 📱", next: "singles" },
        { label: "Ignore phone and finish 1 more research paper 📚", next: "papers" }
      ]
    },
    suija: {
      text: "You type 'Sui ja!' — Two seconds later, the reply arrives: 'Jode j suishu. Also, did you eat dinner properly?' You can't help but smile.",
      choices: [
        { label: "Say 'Tameta nu shak rotli 🍅'", next: "end_cozy" },
        { label: "Challenge them to a 1 AM Shayari battle ✍️", next: "end_shayari" }
      ]
    },
    singles: {
      text: "Ping! Ping! Ping! Ping! Ping! Your friend's phone nearly flies off their bed. 'Khushboo, why do you type like a typewriter?! 😂'",
      choices: [
        { label: "Send one more '.' just to annoy them 😈", next: "end_chaos" },
        { label: "Switch to deep 1 AM philosophy mode 🧠", next: "end_cozy" }
      ]
    },
    papers: {
      text: "You power through the abstract and highlight 3 key citations. Suddenly, a notification pops up: 'I just downloaded 21 papers so you don't have to do this alone.'",
      choices: [
        { label: "Melt a little ('Eeww, stop it' secretly) 🥹", next: "end_solidarity" }
      ]
    },
    end_cozy: {
      ending: "✨ Ending Unlocked: Peak 1 AM Warmth",
      text: "An hour disappears in effortless conversation, bad jokes, and genuine comfort. You finally drift off to sleep with a 'Good Night 🌉' and a full heart."
    },
    end_shayari: {
      ending: "✍️ Ending Unlocked: Midnight Poets Society",
      text: "You trade hilarious bilingual shayaris until 2 AM. None of them make sense by morning, all of them become legendary inside jokes."
    },
    end_chaos: {
      ending: "😂 Ending Unlocked: Notification Chaos Queen",
      text: "47 unread messages in 3 minutes. Zero regrets. Formalities officially destroyed for the night."
    },
    end_solidarity: {
      ending: "📚 Ending Unlocked: The 21-Paper Legend",
      text: "You realize the best kind of friendship isn't loud — it's someone quietly downloading 21 papers beside you at 1 AM."
    }
  },

  bucketList: [
    { id: "bl-1", category: "Travel", text: "Watch a misty sunrise from a quiet mountain cafe", done: false },
    { id: "bl-2", category: "Food", text: "Have a guilt-free, all-out pizza & dessert celebration", done: true },
    { id: "bl-3", category: "Academic", text: "Publish or present a standout research paper with confidence", done: false },
    { id: "bl-4", category: "Experiences", text: "Go on an unplanned late-night ice cream & star-gazing drive", done: false },
    { id: "bl-5", category: "Creative", text: "Fill an entire leather-bound journal with 1 AM thoughts & Polaroids", done: false },
    { id: "bl-6", category: "Travel", text: "Visit a peaceful beach town with zero alarms set", done: false },
    { id: "bl-7", category: "Milestones", text: "Celebrate VGEC graduation day with the whole inner circle", done: false },
    { id: "bl-8", category: "Cozy", text: "Build a dreamy corner at home with fairy lights & bookshelves", done: false }
  ],

  dreamLife: [
    {
      id: "home",
      tab: "🏡 Dream Home",
      title: "The Sunlit Botanical Apartment",
      img: "assets/pics/03_doodles_accents/03_potted_plant.webp",
      highlights: [
        "Floor-to-ceiling windows with sheer cream curtains & morning sunlight",
        "A dedicated reading nook packed with potted plants, fairy lights & warm throws",
        "A cozy coffee & chai bar that always smells like cardamom and rain"
      ]
    },
    {
      id: "wardrobe",
      tab: "👗 Dream Wardrobe",
      title: "Effortless Pastel & Cozy Knits",
      img: "assets/pics/01_poses/01_coffee_mug_sweater.webp",
      highlights: [
        "Soft lavender sweaters, breezy floral dresses, and comfortable canvas totes",
        "Minimalist gold hoops, hair bows, and vintage-style sunglasses",
        "Zero uncomfortable outfits — 100% elegance meets comfort"
      ]
    },
    {
      id: "vacation",
      tab: "✈️ Dream Vacation",
      title: "Misty Hills & Coastal Sunsets",
      img: "assets/pics/01_poses/06_vintage_camera.webp",
      highlights: [
        "Waking up to mountain fog with a vintage camera and hot coffee",
        "Collecting postcards, pressed flowers, and Polaroids from tiny bookshops",
        "Long evening walks with headphones on and zero itinerary"
      ]
    },
    {
      id: "weekend",
      tab: "🕯️ Ideal Weekend",
      title: "Slow Mornings & 1 AM Laughs",
      img: "assets/pics/01_poses/05_headphones_music.webp",
      highlights: [
        "Sleeping in without alarms, followed by homemade comfort food",
        "Afternoon journaling, music discovery, and zero academic stress",
        "Late-night catch-ups that turn into core memories"
      ]
    }
  ],

  futureMe: {
    letterTitle: "Dear Future Khushboo (2029),",
    letterBody: "I hope you still laugh at the silly things, still refuse fake formalities, and still protect your peace fiercely. I hope every sleepless night spent researching, learning, and figuring things out turned into a life that feels calm, proud, and unmistakably yours. Never lose your softness — it's your quietest superpower.",
    goals: [
      "Master my craft and build work I'm genuinely proud of",
      "Travel to at least 3 dream destinations with my camera",
      "Keep my inner circle close, no matter how busy life gets",
      "Stay curious, grounded, and unapologetically myself"
    ]
  },

  dayInLife: [
    { time: "08:30 AM", emoji: "☕", title: "Slow Morning & Warm Chai", desc: "Waking up gently, checking messages, and fueling up with tea before the day begins." },
    { time: "11:00 AM", emoji: "💻", title: "VGEC & Deep Focus Mode", desc: "Tackling lectures, organizing notes, and turning complex research into neat clarity." },
    { time: "04:30 PM", emoji: "🌸", title: "Campus Breezes & Friends", desc: "Unwinding after classes, sharing laughs, and collecting little everyday stories." },
    { time: "08:30 PM", emoji: "🍅", title: "Comfort Dinner", desc: "Tameta nu shak rotli or something warm — recharging with zero rush." },
    { time: "10:30 PM", emoji: "🎧", title: "Headphones & Journaling", desc: "Lo-fi music on, scribbling reflections, and letting the day's noise fade." },
    { time: "01:00 AM", emoji: "🌙", title: "Peak Philosopher Hours", desc: "The best conversations, random shayari, and 'Good Night 🌉' before sleep." }
  ],

  universeMap: [
    { id: "vgec", x: 22, y: 34, emoji: "🎓", name: "VGEC Campus", tag: "Where It Happens", desc: "Research presentations, 21-paper marathons, and unforgettable college memories." },
    { id: "chai-spot", x: 46, y: 58, emoji: "☕", name: "Midnight Chai Corner", tag: "Comfort Zone", desc: "Where every stressful day melts away over a warm cup and honest talk." },
    { id: "library", x: 35, y: 22, emoji: "📚", name: "The 21-Paper Fortress", tag: "Focus Realm", desc: "Built out of citations, determination, and a best friend's solidarity." },
    { id: "starlight", x: 74, y: 26, emoji: "🌙", name: "1 AM Starlight Rooftop", tag: "Night Owl Peak", desc: "Quiet skies, deep thoughts, and 'Good Night 🌉' echoing into the night." },
    { id: "mountains", x: 80, y: 65, emoji: "⛰️", name: "Dream Misty Hills", tag: "Bucket List", desc: "A future escape with crisp air, a vintage camera, and zero deadlines." },
    { id: "home-hearth", x: 18, y: 72, emoji: "🏡", name: "Home & Comfort Kitchen", tag: "Roots", desc: "Tameta nu shak rotli, family warmth, and the place that keeps you grounded." }
  ],

  quiz: {
    questions: [
      {
        q: "It's 1:00 AM and you're wide awake. What are you doing?",
        options: [
          { text: "Having a deep, chaotic conversation with a friend", type: "philosopher" },
          { text: "Organizing tomorrow's notes & research tabs", type: "researcher" },
          { text: "Listening to lo-fi with headphones and journaling", type: "dreamer" },
          { text: "Raiding the kitchen for a midnight snack", type: "cozy" }
        ]
      },
      {
        q: "Someone starts being overly formal with you. Your reaction?",
        options: [
          { text: "'Eeww, stop it' — zero formalities allowed!", type: "philosopher" },
          { text: "Politely steer it back to something productive", type: "researcher" },
          { text: "Smile shyly and change the topic gently", type: "dreamer" },
          { text: "Offer them chai to break the ice", type: "cozy" }
        ]
      },
      {
        q: "Pick your ideal Sunday afternoon:",
        options: [
          { text: "Laughing over inside jokes and old memories", type: "philosopher" },
          { text: "Checking 3 big items off my bucket list", type: "researcher" },
          { text: "Taking Polaroids and curating a moodboard", type: "dreamer" },
          { text: "Tameta nu shak rotli + a cozy nap", type: "cozy" }
        ]
      },
      {
        q: "What's your signature friendship move?",
        options: [
          { text: "Sending single-single messages until they reply", type: "philosopher" },
          { text: "Downloading 21 papers just to support them", type: "researcher" },
          { text: "Noticing when their mood drops without them saying a word", type: "dreamer" },
          { text: "Making sure they eat and sleep on time ('Sui ja!')", type: "cozy" }
        ]
      }
    ],
    results: {
      philosopher: {
        emoji: "🌙",
        title: "1 AM Philosopher Khushboo",
        desc: "You're pure midnight magic — brutally honest, hilarious, and the person everyone wants on the other end of a late-night text."
      },
      researcher: {
        emoji: "📚",
        title: "The 21-Paper Mastermind",
        desc: "Calm under pressure, razor-sharp, and unstoppable. You turn chaos into structured brilliance without breaking a sweat."
      },
      dreamer: {
        emoji: "🌸",
        title: "Botanical Aesthetic Dreamer",
        desc: "Soft-hearted, observant, and deeply creative. You collect memories like pressed flowers and make the world feel gentler."
      },
      cozy: {
        emoji: "☕",
        title: "Warm Chai & Comfort Keeper",
        desc: "Grounded, nurturing, and full of warmth. Being around you feels like coming home after a long day."
      }
    }
  },

  hiddenImageMessages: {
    "01_coffee_mug_sweater.webp": "🤫 Secret Whisper: This mug is 80% coffee, 20% 1 AM thoughts!",
    "02_waving_floral_dress.webp": "🌸 Secret Whisper: Zero formalities allowed beyond this point!",
    "03_laptop_tea_desk.webp": "📚 Secret Whisper: 21 research papers? Easy work for Khushboo!",
    "04_journaling_notebook.webp": "✍️ Secret Whisper: Page 42 contains top-secret shayari drafts.",
    "05_headphones_music.webp": "🎧 Secret Whisper: Currently playing '1 AM Conversations' on repeat.",
    "06_vintage_camera.webp": "📸 Secret Whisper: Smile! You just unlocked a hidden Polaroid memory.",
    "07_hand_heart_lavender.webp": "💜 Secret Whisper: Crafted with endless warmth for Khushboo Mistry!"
  }
};

export const PROFESSIONAL_DATA = {
  profile: {
    name: "Khushboo Mistry",
    role: "Python Developer | AI/ML Engineer",
    summary:
      "M.Tech. Information Technology student specializing in AI/ML, NLP, deep learning, computer vision, and document intelligence. Hands-on experience developing Python-based applications and ML workflows using TensorFlow, PyTorch, FastAPI, and retrieval pipelines. Research interests include reducing LLM hallucinations through evidence retrieval, claim-level verification, and confidence-aware response decisions.",
    email: "khushboomistry003@gmail.com",
    phone: "+91-9979324528",
    github: "https://github.com/Kmmistry",
    githubHandle: "Kmmistry",
    kaggle: "https://www.kaggle.com/kmmistry",
    kaggleHandle: "kmmistry",
    location: "Chandkheda, Gujarat, India",
    portrait: "assets/pics/01_poses/03_laptop_tea_desk.webp",
    metrics: [
      { value: "8.33", label: "M.Tech. IT CGPA (VGEC)" },
      { value: "8.23", label: "B.E. Computer Eng. CGPA" },
      { value: "4+", label: "End-to-End AI/ML Systems" },
      { value: "2", label: "Industry & Training Roles" }
    ],
    researchPhilosophy: [
      "As an M.Tech. Information Technology researcher at Vishwakarma Government Engineering College (VGEC), my work sits at the intersection of Retrieval-Augmented Generation (RAG), Natural Language Inference (NLI), and reliable AI deployment.",
      "Rather than treating large language models as black-box answer generators, I focus on evidence-grounded pipelines — combining hybrid semantic + lexical retrieval (FAISS, BM25, Reciprocal Rank Fusion) with claim-level verification and confidence-aware response decisions.",
      "Alongside research, I enjoy mentoring aspiring developers in Python, Machine Learning, Deep Learning, and full-stack web fundamentals — turning abstract algorithms into clean, reproducible code."
    ],
    pillars: [
      {
        title: "Document Intelligence & Hybrid RAG",
        desc: "Multi-PDF chunking, 384-d Sentence Transformer embeddings, FAISS vector indexing, BM25 keyword retrieval, and Reciprocal Rank Fusion (RRF)."
      },
      {
        title: "LLM Reliability & Evaluation",
        desc: "Self-RAG inspired adaptive retrieval, Qwen2.5 experimentation, NLI claim verification, TruthfulQA, BLEURT, nDCG, Precision, Recall, and MRR."
      },
      {
        title: "Deep Learning & Computer Vision",
        desc: "Image classification, object detection, landmark recognition, CNN architectures, and data augmentation in TensorFlow, PyTorch, and OpenCV."
      },
      {
        title: "Backend APIs & Technical Mentorship",
        desc: "Building interactive ML interfaces with FastAPI and Streamlit while guiding learners through ML workflows, debugging, and clean architecture."
      }
    ]
  },
  filters: ["All", "LLM & RAG", "Research", "Computer Vision"],
  projects: [
    {
      id: "hallucination-reduction",
      category: "Research",
      badge: "M.Tech. Research",
      year: "2025–Present",
      title: "Hallucination Reduction in Large Language Models",
      summary:
        "Confidence-aware RAG framework combining evidence retrieval with claim-level verification using Natural Language Inference (NLI).",
      highlights: [
        "Adaptive retrieval & selective answer revision inspired by Self-RAG using Qwen2.5",
        "Claim-level factual verification via Natural Language Inference (NLI)",
        "Benchmarked on TruthfulQA with BLEURT & factual-reliability metrics"
      ],
      details:
        "Developing a confidence-aware framework that combines retrieval-augmented generation with claim-level verification using NLI. Exploring adaptive retrieval and selective answer revision inspired by Self-RAG with Qwen2.5 as the language model, evaluated using TruthfulQA and factual-reliability metrics including BLEURT.",
      tags: ["Qwen2.5", "Self-RAG", "NLI", "TruthfulQA", "BLEURT"]
    },
    {
      id: "docuchat-rag",
      category: "LLM & RAG",
      badge: "Hybrid RAG System",
      year: "2025",
      title: "DocuChat – PDF-Based RAG Chatbot",
      summary:
        "Multi-PDF question-answering application with source-grounded citations using hybrid FAISS + BM25 retrieval and Reciprocal Rank Fusion.",
      highlights: [
        "384-dimensional embeddings via all-MiniLM-L6-v2 & multi-PDF text chunking",
        "Hybrid semantic (FAISS) + keyword (BM25) pipeline merged with Reciprocal Rank Fusion",
        "Evaluated retrieval quality using nDCG, Precision, Recall, and MRR on a 15-question benchmark"
      ],
      details:
        "Built a document QA application processing multiple PDFs. Implemented hybrid retrieval combining semantic search (Sentence Transformers + FAISS) with keyword search (BM25) merged via Reciprocal Rank Fusion (RRF). Used 384-dimensional all-MiniLM-L6-v2 embeddings and evaluated retrieval quality with nDCG, Precision, Recall, and MRR on a 15-question benchmark.",
      tags: ["Python", "Sentence Transformers", "FAISS", "BM25", "RRF", "NLP"]
    },
    {
      id: "researchmind-ai",
      category: "LLM & RAG",
      badge: "Literature Intelligence",
      year: "2025",
      title: "Research Gap Finder (ResearchMind AI)",
      summary:
        "AI-powered literature review platform using semantic search, document chunking, FAISS indexing, and an interactive Streamlit interface.",
      highlights: [
        "Automated PDF parsing and structured chunking with PyMuPDF",
        "High-speed semantic similarity search using FAISS & Cosine Similarity",
        "Interactive literature exploration dashboard with Streamlit, Matplotlib & Plotly"
      ],
      details:
        "Developed an AI-powered literature review platform using PyMuPDF for PDF extraction, semantic chunking, FAISS-based vector search with Cosine Similarity, and interactive visualizations built with Streamlit, Matplotlib, and Plotly.",
      tags: ["Python", "Streamlit", "PyMuPDF", "FAISS", "Cosine Similarity", "Plotly"]
    },
    {
      id: "pet-face-cnn",
      category: "Computer Vision",
      badge: "Deep Learning",
      year: "2024",
      title: "Pet Face Classification using Deep Learning",
      summary:
        "CNN-based image-classification model built with TensorFlow, image preprocessing, and data augmentation for strong generalization.",
      highlights: [
        "Custom Convolutional Neural Network (CNN) architecture built in TensorFlow",
        "Structured image preprocessing & augmentation pipeline to boost generalization",
        "End-to-end model training, validation, and inference workflow"
      ],
      details:
        "Developed a Convolutional Neural Network (CNN) image-classification pipeline to identify pet faces from image data, applying structured preprocessing and data augmentation workflows in TensorFlow.",
      tags: ["Python", "TensorFlow", "CNN", "Image Processing"]
    }
  ],
  skillGroups: [
    {
      title: "Programming & Web",
      items: ["Python", "C", "C++", "JavaScript", "HTML", "CSS", "REST APIs"]
    },
    {
      title: "AI / ML & Frameworks",
      items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Explainable AI", "TensorFlow", "PyTorch", "FastAPI", "Streamlit", "Scikit-learn", "OpenCV"]
    },
    {
      title: "LLM & Retrieval",
      items: ["Transformers", "Sentence Transformers", "FAISS", "BM25", "RAG", "NumPy", "Pandas", "SciPy", "Matplotlib"]
    },
    {
      title: "Databases & Platforms",
      items: ["MySQL", "PostgreSQL", "Git", "GitHub", "Kaggle", "Google Colab", "Hugging Face"]
    }
  ],
  experience: [
    {
      period: "July 2025 – Dec 2025",
      role: "AI/ML & Web Development Trainer",
      org: "Pransh Study & Career Point",
      points: [
        "Delivered technical training in Machine Learning, Deep Learning, and web development with implementation-oriented examples.",
        "Guided learners through practical coding exercises and mini-projects, including recommendation-system workflows.",
        "Supported project development across data preparation, model-building steps, debugging practices, and web-based applications."
      ]
    },
    {
      period: "Dec 2024 – Apr 2025",
      role: "AI/ML Intern",
      org: "1Stop.ai",
      points: [
        "Worked on computer-vision tasks involving image classification, object detection, and landmark recognition.",
        "Implemented and experimented with deep-learning models using TensorFlow across training, prediction, and evaluation."
      ]
    }
  ],
  education: [
    {
      period: "2025 – Present",
      degree: "Master of Technology (M.Tech.) in Information Technology",
      school: "Vishwakarma Government Engineering College (VGEC), Chandkheda",
      score: "CGPA: 8.33"
    },
    {
      period: "2021 – 2025",
      degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
      school: "Shankarsinh Vaghela Bapu Institute of Technology, Vasan",
      score: "CGPA: 8.23"
    }
  ]
};
