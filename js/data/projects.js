/*
  Projects shown in the "Projects" section and its detail modal.
  toolsUsed keys must match the keys in ./icons.js (tools).
*/
export const projects = [
  {
    jobType: "DataFurnace",
    image: "image/projects/dataFurnace1.png",
    additionalImage: ["image/projects/dataFurnace2.png", "image/projects/dataFurnace3.png", "image/projects/dataFurnace4.png", "image/projects/dataFurnace5.png"],
    description: "Drop in a messy Excel, Word, or PDF file and get a clean table back. It finds the real header row, removes titles, notes, and totals, and fixes typos. You can undo every fix. Click a column to see it as a graph, or drag several into the graph box to combine them. Everything runs in your browser, so your file never gets uploaded.",
    toolsUsed: ["html", "css", "javascript", "nodejs", "python", "git", "github"],
  },
  {
    jobType: "Motion Maktaba",
    image: "image/projects/MotionMaktaba1.png",
    additionalImage: ["image/projects/MotionMaktaba2.png", "image/projects/MotionMaktaba3.png", "image/projects/MotionMaktaba4.png", "image/projects/MotionMaktaba5.png"],
    description: "A live library of UI motion specimens. Filter animated buttons, toggles, and other components by element, interaction, and effect. Play with each one on the page, then open it on the workbench to tweak it.",
    toolsUsed: ["html", "css", "javascript", "vscode", "git", "github"],
    link: "https://mr-marian0.github.io/MOTION-MAKTABA/",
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
  },
  {
    jobType: "Identification Reviewer",
    image: "image/projects/revWeb1.png",
    additionalImage: ["image/projects/revWeb4.png", "image/projects/revWeb3.png", "image/projects/revWeb2.png"],
    description: "A study tool I built while preparing for the Civil Service Exam. Users type a sentence, pick a word to hide, and then quiz themselves. Answers are saved in the browser.",
    toolsUsed: ["html", "css", "javascript", "vscode", "git", "github"],
  },
  {
    jobType: "Game Development: I'm Not Insane",
    image: "image/projects/gameDev1.png",
    additionalImage: ["image/projects/gameDev2.png", "image/projects/gameDev3.png", "image/projects/gameDev4.png", "image/projects/gameDev5.png"],
    description: "A 2D top-down puzzle game where you solve rooms to escape an asylum. Characters, textures, and UI were drawn in Krita.",
    toolsUsed: ["unity", "csharp", "vscode", "krita", "git", "github"],
  },
];
