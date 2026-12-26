/*
  ALL YOUR TEXT AND VIDEOS LIVE IN THIS FILE.
  Change the words between the quotes, save, and refresh the page.

  A "video" can be:
    "videos/my-film.mp4"                      a file you put in the videos folder
    "https://www.youtube.com/watch?v=..."     a YouTube link
    "https://vimeo.com/..."                   a Vimeo link
    ""                                        nothing yet (shows a countdown placeholder)

  A "poster" is the still picture shown before a video plays, e.g. "images/my-film.jpg".
  For a phone-shaped video, add   vertical: true
*/
window.SITE = {
  name: "Amine Hizi",
  role: "Computer engineering student, software and AI agents",
  location: "Tunisia",
  email: "hizi.amin11@gmail.com",            // e.g. "hello@example.com"
  cv: "",               // e.g. "images/my-cv.pdf"

  links: [
    { label: "GitHub", url: "https://github.com/aminHizi" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/amine-hizi" },
  ],

  showreel: { video: "videos/showreel.mp4", poster: "" },

  // Add, remove or reorder projects freely. Each "id" must be different, with no spaces.
  // "link" adds a "See the code" button, "post" adds a "Read my post" button. "tech" is the "How it works" text. Leave any field as "" to hide it.
  projects: [
    { id: "tally", title: "Tally", category: "Data", year: "", client: "", role: "", tools: "Python, FastAPI, DuckDB, SQLGlot, JavaScript", video: "videos/tally.mp4", poster: "images/tally.jpg", link: "https://github.com/aminHizi/tally",
      text: "Tally helps small businesses see how they are doing from the files they already have. Drop in Excel or CSV exports, ask a question in plain English, and get numbers you can check. It runs on your own computer, and when a check fails it gives no number instead of a wrong one.",
      tech: "A FastAPI server loads the files into DuckDB and builds a semantic model: which columns are measures, which are dimensions, and how the tables join. A question becomes a structured query, and a compiler built on SQLGlot turns that into SQL. Joins only go from many to one, so no row is counted twice, and each total is calculated a second way. If the two results differ, the answer is held back. Using an AI model is optional." },
    { id: "verso", title: "Verso", category: "AI", year: "", client: "", role: "", tools: "Python, FastAPI, SQLite, ONNX, Gemini API, JavaScript", video: "videos/verso.mp4", poster: "images/verso.jpg", link: "",
      text: "Verso helps you study large PDFs. Ask a question and get an answer where every quote has been checked against the PDF, with the page one click away. Then practise with summaries, flashcards, quizzes and a concept map.",
      tech: "Each PDF is split into short passages and stored in SQLite, with a full-text index and vector embeddings. A question runs a keyword search (BM25) and a vector search, merges the results and sorts them with a reranker. The search models run on the CPU through ONNX, so only the best passages are sent to Gemini. Separate code then looks up every quote in the PDF text and rejects the ones it cannot find. Each PDF is indexed in its own process, so a broken file cannot crash the server." },
    { id: "lx", title: "LX", category: "AI", year: "", client: "", role: "", tools: "Python, FastAPI, Gemini API, Docker, React, CodeMirror", video: "videos/lx.mp4", poster: "images/lx.jpg", link: "https://github.com/aminHizi/LX",
      text: "LX turns a photo of handwritten notes into a LaTeX document you can edit. The page, the LaTeX and the PDF sit side by side, and the parts that were hard to read are highlighted so you can check them.",
      tech: "A FastAPI server asks Gemini to read each page twice, then compares the two readings symbol by symbol and marks the places where they disagree. The LaTeX is compiled with pdflatex in a throwaway Docker container that has no network and no access to your files. If it does not compile, the error goes back to the model, which gets up to three tries to repair it. A repair that deletes too much of the page is refused. The React app shows the code in a CodeMirror editor and updates the PDF as you correct it." },
    { id: "printsight", title: "PrintSight", category: "Real time", year: "", client: "Fab43", role: "", tools: "Node.js, Express, React, MongoDB, MQTT, WebSockets, Raspberry Pi", video: "", poster: "images/printsight.jpg", link: "https://github.com/aminHizi/printSight", post: "https://www.linkedin.com/posts/amine-hizi_webdevelopment-realtimesystems-mqtt-ugcPost-7512248864389853185-h2n3/",
      text: "PrintSight watches 3D printers in real time and catches failed prints early, before they waste hours of filament. A camera films the print, and three AI models on a Raspberry Pi look for problems such as spaghetti and stringing. When they find one, the alert appears on a live dashboard next to the camera view and the printer data, and the print can be paused from there. Made with Mohamed Hamzaoui during a three-month internship at Fab43.",
      tech: "The Raspberry Pi runs three detectors on the camera frames: ShuffleNet with YOLOv8, MobileNetV3 with Grad-CAM, and MobileNetV3 with SSDLite. It publishes telemetry, detections and events over MQTT. The React dashboard subscribes through WebSockets, so new data appears as soon as it is sent, and the camera arrives as an MJPEG stream. A Node.js and Express backend listens to the same topics and saves printer states and logs in MongoDB, with one log per confirmed defect instead of one per frame. Sign-in uses JWT in HTTP-only cookies, and printer commands go through the backend." },
  ],

  about: {
    photo: "images/me.jpg",
    text: [
      "I am a computer engineering student at ENIS in Sfax. I build AI agents and full-stack software with Python, TypeScript, LangGraph, Node.js and React.",
      "I care about AI you can rely on: answers that are checked, actions that are limited, and a person who takes over when the AI is unsure.",
    ],
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "LangGraph", "LangChain", "Node.js", "NestJS", "Express", "React", "Next.js", "Tailwind CSS", "PostgreSQL", "MongoDB", "MQTT", "WebSockets", "pandas", "scikit-learn", "Power BI", "Docker", "Git", "GitHub Actions"],
  },

  experience: [
    { title: "AI agent developer", place: "Independent, for 3 online stores", dates: "Feb 2026 to now", text: "Built an AI agent that analyses Meta Ads, finds the weak and the strong ads, and suggests new ideas. The store owner decides before any ad is changed." },
    { title: "Software engineering intern", place: "Fab43, Tunisia", dates: "Jun to Aug 2026", text: "Built a real-time platform that shows live data, camera feeds and AI alerts from 4 printers in one dashboard, with protected printer controls." },
    { title: "Technical intern", place: "Tunisie Telecom", dates: "Jul to Aug 2025", text: "Analysed network activity and system logs, and wrote technical reports." },
    { title: "English teacher, volunteer", place: "AIESEC, Cairo, Egypt", dates: "Aug to Sep 2025", text: "" },
  ],
  education: [
    { title: "Computer engineering degree", place: "ENIS, Sfax", dates: "2024 to now", text: "" },
    { title: "Preparatory cycle, mathematics and physics", place: "IPEIT, Tunis", dates: "2022 to 2024", text: "" },
  ],
  languages: ["Arabic (native)", "French (fluent)", "English (fluent)"],

  // The joke files inside the Trash
  trash: ["final.mp4", "final_v2.mp4", "final_v2_REAL.mp4", "final_v2_REAL_use_this_one.mp4", "untitled_export_47.mov"],
};
