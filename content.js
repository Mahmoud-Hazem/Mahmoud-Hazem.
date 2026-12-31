/* ==========================================================================
   ALL THE TEXT, LINKS AND PHOTO NAMES OF THE SITE LIVE IN THIS FILE.
   Change the words between the quotes. Keep the quotes, commas and brackets.
   Photos: upload the file next to index.html and write its name here.
   ========================================================================== */
const SITE = {

  /* Turn a part of the site on (true) or off (false) */
  features: { hobbies: true, photography: true, football: true, interests: true },

  name: "Mahmoud Hazem",
  initials: "MH",
  email: "mahmoud2019hazem@gmail.com",
  phone: "+20 111 273 2212",
  location: "Cairo, Egypt",

  /* Social links. A link left as "" is hidden everywhere. */
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/mahmoud7hazem/" },
    { label: "TikTok", url: "https://www.tiktok.com/@mahmoudhazem7911" },
    { label: "Facebook", url: "https://web.facebook.com/mahmoud.hazem21" },
    { label: "X", url: "https://x.com/Mahmoud52985036" },
    { label: "ResearchGate", url: "https://www.researchgate.net/profile/Mahmoud-Hazem-7" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mahmoud-hazem-2a2489222/" },
  ],

  /* ---------------- HOME ---------------- */
  home: {
    hello: "Hello, I’m Mahmoud.",
    title: "An engineer by education, an operator by experience, and a curious mind by nature.",
    sub: "I enjoy bringing ideas to life and connecting technology with real-world challenges.",
    portrait: "portrait-suit.webp", portraitAlt: "Mahmoud Hazem in a dark suit and red tie",
    aboutTitle: "Co-founder of Innovatera.",
    aboutText: "I run operations, build partnerships and organize programs and events.",
    aboutPhoto: "jf1st.jpeg", aboutPhotoAlt: "Mahmoud outdoors, smiling, in a grey suit",
    stats: [["4 to 50+", "team members"], ["10+", "partnerships"], ["5+", "signed contracts"], ["1,000+", "learners reached"]],
    areas: [
      ["Operations", "Day-to-day operations, documents, processes and delivery.", "experience"],
      ["Partnerships", "Finding partners, negotiating agreements and keeping them running.", "projects"],
      ["Programs and events", "Hackathons, internships, webinars and conferences.", "events"],
      ["Entrepreneurship", "Co-founded Innovatera and grew it from 4 to 50+ people.", "experience"],
    ],
    beyondTitle: "Photography, video and a few other interests.",
    closing: "Have something interesting in mind?", closingSub: "I’d love to hear about it.",
  },

  /* ---------------- ABOUT ---------------- */
  about: {
    title: "Hi, I’m Mahmoud.",
    photo: "podium.webp", photoAlt: "Mahmoud speaking at a podium between two flags",
    heading: "Operator and co-founder.",
    paragraphs: [
      "I co-founded Innovatera and ran its operations: partnerships, programs, events and team coordination.",
      "I like workflows that keep working when one person is away.",
    ],
    story: [
      { date: "2019 – 2024", title: "Bachelor’s degree", text: "French University in Egypt, Cairo.", photo: "graduation.webp", alt: "Mahmoud in a graduation gown, Class of 2024" },
      { date: "Jul 2024", title: "Master’s degree", text: "Université de Haute-Alsace, France.", photo: "thesis.webp", alt: "Holding the master thesis" },
      { date: "2024 – 2026", title: "Innovatera", text: "Co-founded the company, then ran its operations as it grew to 50+ people and reached South Korea and the EU." },
      { date: "Dec 2025", title: "Conference presentation", text: "Presented at the International Workshop on Smart Metal Reject Reduction and Energy.", photo: "speaker.webp", alt: "Presenting at a podium" },
    ],
  },

  /* ---------------- EXPERIENCE & WORK ---------------- */
  work: {
    title: "What I’ve run and built.",
    experience: [
      { title: "Co-Founder and Chief Operating Officer", org: "Innovatera", dates: "Jul 2024 – Jul 2026",
        points: ["Grew the team from 4 to 50+ and expanded from Egypt to South Korea and the EU.",
          "Built and managed 10+ partnerships. Signed 5+ contracts in Egypt and an MOU in South Korea.",
          "Drafted proposals, business plans, contracts and training materials.",
          "Planned procurement: suppliers, offers, and sourcing LEGO robotics kits, Arduino boards and electronics.",
          "Set up workflows for program development, instructor onboarding and partner handover.",
          "Ran programs reaching 1,000+ learners."] },
      { title: "Intern, Light Rail Train Monitoring", org: "CRRC Corporation, LRT Project", dates: "Aug – Oct 2022",
        points: ["Worked inside live rail operations: safety protocols, maintenance and real-time monitoring."],
        photo: "control-panel.webp", alt: "Working at an industrial control panel" },
    ],
    projects: [
      { title: "Innovatera Hackathon 2026", what: "A hackathon on technology solutions for women’s health and the environment.",
        part: "Pitched it to partners, planned the day and program, assigned organizer roles and supervised the event.",
        photos: [["hackathon.webp", "Hackathon participants and organizers on stage"]] },
      { title: "South Korea expansion", what: "Innovatera’s first international partnership.",
        part: "Organized and led the online meetings, from first introduction to the signed MOU.",
        photos: [["south-korea.webp", "Innovatera team with a South Korean partner"]] },
      { title: "Internship program", what: "Training for university students in programming, education and project management.",
        part: "Prepared and led the webinars and sessions, and mentored interns through their projects.",
        photos: [["intern-team.webp", "Programming team internship graduation"], ["intern-graduate.webp", "Internship graduation with an intern"]] },
    ],
    events: [
      { role: "Usher", where: "African Medical Students Conference", photos: [["usher-1.webp", "Usher at a conference"], ["usher-2.webp", "Usher at a conference"]] },
      { role: "Exhibitor", where: "UFE Job Fair, two editions", photos: [["job-fair-1.webp", "At the UFE Job Fair"], ["job-fair-2.webp", "At the UFE Job Fair 2026"]] },
      { role: "Participant", where: "AI Everything exhibition, representing Innovatera", photos: [["ai-everything-1.webp", "At AI Everything"], ["ai-everything-2.webp", "At AI Everything"]] },
      { role: "Judge", where: "Hult Prize UFE and Innovation BNU Hackathon", photos: [["judge-bnu.webp", "Judge at the BNU Innovation Forum"], ["forum-winners.webp", "With the Innovation Forum winners"]] },
      { role: "Mentor and judge", where: "AUF regional Hackathon", photos: [["auf-judge.webp", "Group photo at the AUF Hackathon"]] },
      { role: "Presenter", where: "International Workshop on Smart Metal Reject Reduction and Energy (IWSMR²), Cairo, December 2025", photos: [["speaker-award.webp", "Speaker award at the workshop"]] },
      { role: "Competitor", where: "1st place at Innovation competition, UFE and UQAT, January 2025", photos: [["first-place.webp", "The winning team holding certificates"]] },
    ],
    education: [
      { degree: "Master’s in Mechatronics", school: "Université de Haute-Alsace, France", dates: "Jul 2024", note: "GPA 15.5/20" },
      { degree: "Bachelor’s in Mechanical", school: "French University in Egypt, Cairo", dates: "2019 – 2024", note: "GPA 16.1/20" },
    ],
    training: "Force of Nature: consultant and speaker training",
    research: [
      { title: "Industry 4.0-Based Smart Inspection for Industrial Boilers", venue: "IWSMR², Cairo, December 2025", url: "" },
      { title: "Beyond Damage Assessment: Recyclable Material Detection in Aerial Disaster Imagery", venue: "arXiv preprint, with Karim Hammoudi", url: "https://arxiv.org/abs/2606.21279" },
    ],
    skills: [
      ["Operations", "Process design · Program coordination · Procurement · Quality control"],
      ["Partnerships", "Negotiation · Contracts and MOUs · Stakeholder communication"],
      ["Tools", "Microsoft Office · Python · HTML, CSS, JavaScript"],
      ["Languages", "Arabic: native · English: C1 · French: professional working"],
    ],
    contentPhotos: [["reel-1.webp", "Filming an Instagram reel"], ["reel-2.webp", "Filming an Instagram reel"], ["website-build.webp", "A website I built with HTML, CSS and JavaScript"]],
    /* Videos: paste normal share links (TikTok, Instagram, YouTube). The site turns them into players. */
    presentations: [
      ["Talking presentation", "https://youtu.be/BrLqufcnP9A"],
      ["Online presentation", "https://youtu.be/dMvEyHVtP9s"],
      ["Online presentation", "https://youtu.be/Y1kX3xpr-5Q"],
    ],
    reels: [
      ["Innovatera reels", ["https://www.instagram.com/reel/DPGRCm0Al1U/", "https://www.instagram.com/reel/DTS60-cAXN7/", "https://www.instagram.com/reel/DTYVlR_iE5Y/"]],
      ["Collaborations", ["https://www.instagram.com/reel/DPhG49BjfOV/", "https://www.instagram.com/reel/DQuB5dEDzws/"]],
      ["Teaching", ["https://www.instagram.com/reel/DLewhTUvl6T/", "https://www.instagram.com/reel/DL-C9mINtz2/"]],
    ],
  },

  /* ---------------- HOBBIES & BEYOND ---------------- */
  hobbies: {
    line1: "Beyond the job titles, projects, and academic papers...",
    line2: "There’s a person who enjoys a good football match, a beautiful photograph, a new place, and occasionally getting lost in something completely unrelated to work.",
    footballTitle: "Football", footballText: "Clips from my TikTok.",
    football: [
      "https://www.tiktok.com/@mahmoudhazem7911/video/7203089239330786566",
      "https://www.tiktok.com/@mahmoudhazem7911/video/7200893755791101189",
      "https://www.tiktok.com/@mahmoudhazem7911/video/7306260393381432581",
      "https://www.tiktok.com/@mahmoudhazem7911/video/7247842138103270662",
    ],
    onCameraTitle: "On camera",
    onCamera: [
      "https://www.tiktok.com/@mahmoudhazem7911/video/7247275439721352454",
      "https://www.tiktok.com/@mahmoudhazem7911/video/7289882145370246405",
    ],
    photoTitle: "Photography", photoText: "Shot on a phone.",
    categories: ["All", "Architecture", "Street", "Nature", "After dark"],
    interestsTitle: "Other interests",
    interests: [
      ["Climate action", "Community", "Part of the Resilience club community and other youth climate action groups. Trained as a consultant and speaker with Force of Nature."],
      ["Entrepreneurship", "Building", "Co-founded Innovatera and ran its operations."],
      ["Strategy games", "Map control", "Map-control strategy games."],
      ["Writing", "A hobby", "Something I enjoy and keep to myself."],
      ["Short videos", "Reels and clips", "Reels for Innovatera, and clips on my own channels."],
      ["Politics", "Following along", "Something I follow with interest."],
    ],
    badges: [["explorer", "Explorer", "Press Let’s explore"], ["photographer", "Photographer", "Open a photo"], ["curious", "Curious", "Flip three interest cards"], ["goal", "Goal!", "Type the word goal"]],
  },

  /* ---------------- CONTACT ---------------- */
  contact: { title: "Have something interesting in mind?", sub: "I’d love to hear about it." },

  /* ---------------- PHOTO GALLERY ----------------
     One line per photo. cat = category, featured = the big photo, home = shown on the home page.
     To add a photo: copy a line, change the file name and caption. To remove one: delete its line. */
  gallery: [
    { src:"g01.webp", cat:"Architecture", caption:"Light across a mosque interior", w:1500, h:1125 },
    { src:"g02.webp", cat:"Architecture", caption:"A tower seen through iron curls", w:1500, h:1125, home:true },
    { src:"g03.webp", cat:"Nature", caption:"A quiet corner of the river bank", w:1125, h:1500 },
    { src:"g04.webp", cat:"Architecture", caption:"Old stone under a wide sky", w:1500, h:1125 },
    { src:"g05.webp", cat:"Architecture", caption:"Steel and light, overhead", w:1125, h:1500 },
    { src:"g06.webp", cat:"Street", caption:"An elevated line above a wide street", w:1500, h:1125 },
    { src:"g07.webp", cat:"Architecture", caption:"A palace between apartment blocks", w:1500, h:779 },
    { src:"g08.webp", cat:"Nature", caption:"Looking up through a rock arch", w:1500, h:1125 },
    { src:"g09.webp", cat:"Architecture", caption:"A mihrab in blue and white tile", w:1430, h:1500 },
    { src:"g10.webp", cat:"Architecture", caption:"A plaza lined with columns", w:1080, h:1080 },
    { src:"g11.webp", cat:"Nature", caption:"Cliffs with a village below", w:1080, h:1080 },
    { src:"g12.webp", cat:"Architecture", caption:"A courtyard and two minarets", w:1500, h:1125, home:true },
    { src:"g13.webp", cat:"Nature", caption:"Sunset over the water", w:1500, h:1125 },
    { src:"g14.webp", cat:"After dark", caption:"A moonlit skyline on the river", w:1500, h:1125, featured:true },
    { src:"g15.webp", cat:"Nature", caption:"Sunset from a footbridge over a highway", w:1125, h:1500 },
    { src:"g16.webp", cat:"After dark", caption:"City lights on the water", w:1500, h:1125 },
    { src:"g17.webp", cat:"Street", caption:"Palm trees and a fountain plaza", w:1500, h:1125 },
    { src:"g18.webp", cat:"Street", caption:"A busy road with cranes behind", w:1500, h:1125 },
    { src:"g19.webp", cat:"Nature", caption:"Dusk over a roundabout", w:1500, h:1125 },
    { src:"g20.webp", cat:"Nature", caption:"Palms along an evening path", w:1125, h:1500 },
    { src:"g21.webp", cat:"Street", caption:"A corner café and its scooter", w:1280, h:960 },
    { src:"g22.webp", cat:"Street", caption:"Minarets above a market lane", w:1280, h:960 },
    { src:"g23.webp", cat:"Architecture", caption:"Rooftops stacked up a hillside", w:1500, h:1125 },
    { src:"g24.webp", cat:"Nature", caption:"Pine hills at dusk", w:1500, h:1125 },
    { src:"g25.webp", cat:"After dark", caption:"City lights from the hill", w:1500, h:1125 },
    { src:"g26.webp", cat:"Architecture", caption:"Glass and stone in low sun", w:1500, h:1125 },
    { src:"g27.webp", cat:"After dark", caption:"A street after sunset", w:1125, h:1500 },
    { src:"g28.webp", cat:"Street", caption:"A mural at the end of an alley", w:1125, h:1500, home:true },
    { src:"g29.webp", cat:"Architecture", caption:"A tall façade and a blue tent", w:720, h:1280 },
    { src:"g30.webp", cat:"After dark", caption:"A terrace under the night sky", w:1125, h:1500 },
    { src:"g31.webp", cat:"After dark", caption:"A mosque and stairs at night", w:1125, h:1500 },
  ],
};
