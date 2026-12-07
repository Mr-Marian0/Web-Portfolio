/*
  Projects shown in the "Projects" section and its detail modal.
  toolsUsed keys must match the keys in ./icons.js (tools).

  Optional "brand" block puts the project in the SOFTWARE PROJECTS logo strip
  under the hero:
    name     product name shown when the logo is hovered
    logo     logo image (image/projects/logos/)
    plate    background colour behind the logo, matched to the logo's own
    tagline  one short line shown when the logo is hovered
*/
export const projects = [
  {
    jobType: "DataFurnace",
    image: "image/projects/dataFurnace1.png",
    additionalImage: ["image/projects/dataFurnace2.png", "image/projects/dataFurnace3.png", "image/projects/dataFurnace4.png", "image/projects/dataFurnace5.png"],
    description: "Drop in a messy Excel, Word, or PDF file and get a clean table back. It finds the real header row, removes titles, notes, and totals, and fixes typos. You can undo every fix. Click a column to see it as a graph, or drag several into the graph box to combine them. Everything runs in your browser, so your file never gets uploaded.",
    toolsUsed: ["html", "css", "javascript", "nodejs", "python", "git", "github"],
    link: "https://mr-marian0.github.io/DATA-FURNACE/",
    brand: { name: "DataFurnace", logo: "image/projects/logos/datafurnace.png", plate: "#fbf2e8", tagline: "Messy Excel, Word, or PDF in. Clean table out." },
  },
  {
    jobType: "Motion Maktaba",
    image: "image/projects/MotionMaktaba1.png",
    additionalImage: ["image/projects/MotionMaktaba2.png", "image/projects/MotionMaktaba3.png", "image/projects/MotionMaktaba4.png", "image/projects/MotionMaktaba5.png"],
    description: "A live library of UI motion specimens. Filter animated buttons, toggles, and other components by element, interaction, and effect. Play with each one on the page, then open it on the workbench to tweak it.",
    toolsUsed: ["html", "css", "javascript", "vscode", "git", "github"],
    link: "https://mr-marian0.github.io/MOTION-MAKTABA/",
    brand: { name: "Motion Maktaba", logo: "image/projects/logos/motionMaktaba.png", plate: "#edc9a9", tagline: "A live library of UI motion to play with and tweak." },
  },
  {
    jobType: "ClassCart",
    image: "image/projects/classCart1.png",
    additionalImage: ["image/projects/classCart2.png", "image/projects/classCart3.png", "image/projects/classCart4.png", "image/projects/classCart5.png"],
    description: "An online school supply shop. Browse and search products, add them to a cart, and check out with a saved Philippine address picked by region, province, city, and barangay. Shoppers can sign up, reset passwords, save a wishlist, and leave reviews, and an admin page runs the store. Plain HTML, CSS, and JavaScript with no framework, on a Supabase database, login, and storage.",
    toolsUsed: ["html", "css", "javascript", "supabase", "git", "github"],
    link: "https://mr-marian0.github.io/ClassCart/",
    brand: { name: "ClassCart", logo: "image/projects/logos/classCart.png", plate: "#ffffff", tagline: "A school supply shop with cart, checkout, and accounts." },
  },
  {
    jobType: "Mapping, Field Work & Web Development",
    image: "image/projects/mamuric2.png",
    additionalImage: ["image/projects/mamuric1.png", "image/projects/mamuric3.png"],
    description: "Mapped Network Access Point locations for Mamuric7, an internet provider, then built a local server website with XAMPP so admins could manage that data through CRUD operations.",
    toolsUsed: ["html", "css", "javascript", "php", "xampp"],
  },
  {
    jobType: "Thesis: Lab Assistant System",
    image: "image/projects/thesis1.png",
    additionalImage: ["image/projects/thesis2.png", "image/projects/thesis3.png", "image/projects/thesis4.png"],
    description: "A local-server system for managing lab equipment borrowing and user logs, with RFID integration for fast user identification and automatic report generation.",
    toolsUsed: ["html", "css", "javascript", "nodejs", "git", "github", "mysql"],
    brand: { name: "ChestLab", logo: "image/projects/logos/chestlab.png", plate: "#415161", tagline: "Lab equipment borrowing with RFID sign-in." },
  },
  {
    jobType: "Identification Reviewer",
    image: "image/projects/revWeb1.png",
    additionalImage: ["image/projects/revWeb4.png", "image/projects/revWeb3.png", "image/projects/revWeb2.png"],
    description: "A study tool I built while preparing for the Civil Service Exam. Users type a sentence, pick a word to hide, and then quiz themselves. Answers are saved in the browser.",
    toolsUsed: ["html", "css", "javascript", "vscode", "git", "github"],
    brand: { name: "Fill the Blank", logo: "image/projects/logos/fillTheBlank.png", plate: "#201812", tagline: "Hide a word in a sentence, then quiz yourself." },
  },
  {
    jobType: "Game Development: I'm Not Insane",
    image: "image/projects/gameDev1.png",
    additionalImage: ["image/projects/gameDev2.png", "image/projects/gameDev3.png", "image/projects/gameDev4.png", "image/projects/gameDev5.png"],
    description: "A 2D top-down puzzle game where you solve rooms to escape an asylum. Characters, textures, and UI were drawn in Krita.",
    toolsUsed: ["unity", "csharp", "vscode", "krita", "git", "github"],
    brand: { name: "The 1989 Asylum", logo: "image/projects/logos/asylum1989.png", plate: "#000000", tagline: "A 2D puzzle game. Solve each room to escape." },
  },
];
