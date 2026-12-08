/* =====================================================================
   1. YOUR PROJECTS  (edit this list; everything else is automatic)
   ---------------------------------------------------------------------
   Each project:
     title, year, summary (shown on the card), description (array of paragraphs),
     tags (used for the filter buttons and search),
     media: images and videos shown in the pop-up, in order. The first item is the card cover.
        { type: "image",   src: "assets/projects/my-project/render1.jpg", caption: "optional" }
        { type: "video",   src: "assets/projects/my-project/demo.mp4" }      // small local file
        { type: "youtube", id: "dQw4w9WgXcQ" }                                // the part after v= in the URL
        { type: "drive",   id: "FILE_ID" }                                    // Google Drive video (see README note)
     links: buttons at the bottom, e.g. a Google Drive folder, GitHub repo, report PDF
   ===================================================================== */
const PROJECTS = [
  {
    title: "5-DoF Robotic Arm",
    year: "June - December 2024",
    summary: "Led a team of three to build a 5-DoF robotic arm for a Mars Rover",
    description: [
      //"First paragraph: the problem, constraints and your role.",
      //"Second paragraph: design approach, analysis, materials, results."
    ],
    tags: ["Mechatronics", "Design", "CAD"],
    media: [
      { type: "image", src: "assets/roboticArmImg.png", caption: "Final assembly" },
      // Add more only when the files exist, for example:
      { type: "video", src: "assets/armDemo.mp4", caption: "Working Demo" },
      { type: "image", src: "assets/armCAD.png", caption: "Exploded view" }
      // { type: "youtube", id: "REAL_VIDEO_ID" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/IITB-Mars-Rover-Team" }
    ]
  },
  {
    title: "Ball-balancing Stewart Platform",
    year: "August 2026 - Present",
    summary: "A 3-DoF Stewart platform that never lets the ball fall",
    description: [],
    tags: ["Robotics", "Controls", "Image-processing", "Embedded-systems"],
    media: [
      { type: "video", src: "assets/ballBalancingSim.mp4" },
      { type: "video", src: "assets/ballBalancingDemo.mp4" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Ball-Balancing-Stewart-Platfrom" }
    ]
  },
  {
    title: "Automated Chess Board",
    year: "August - November 2025",
    summary: "A chess board that plays against you",
    description: [],
    tags: ["Mechatronics", "Embedded-systems"],
    media: [
      { type: "video", src: "assets/AutomatedChessBoard.mp4" }
      //{ type: "video", src: "assets/ballBalancingDemo.mp4" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Automated-Chess-Board" }
    ]
  },
  {
    title: "Variable Telescope",
    year: "Winter 2020",
    summary: "A unique type of telescope ideated by me when I was 15, which has the capabilty of providing different magnifications with a single eyepiece",
    description: [],
    tags: ["Design"],
    media: [
      { type: "image", src: "assets/telescope1.jpg" },
      { type: "image", src: "assets/telescope2.jpg" },
      { type: "image", src: "assets/telescope3.jpg" },
      { type: "image", src: "assets/telescope4.jpg" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Vario-Telescope" }
    ]
  },
  {
  title: "Face Recognition Attendance System",
  year: "January - April 2026",
  summary: "An application to mark attendance of students by detecting and recognizing faces using images taken by course instructor",
  description: [],//description: ["Describe this project here."],
  tags: ["Image-processing"],
  media: [
    { type: "image", src: "assets/ip1.png" },
    { type: "image", src: "assets/ip2.png" }
  ],
  links: [
    { label: "GitHub", url: "https://github.com/sehgaltarshit/Face-Recognition-Attendance-System" }
  ]
},
  {
    title: "Tracking Targets through Blind Doppler",
    year: "January - April 2026",
    summary: "Tracking a traget using blink doppler with the help of Linear, Extended and Unscented Kalman Filters",
    description: [],//description: ["Describe this project here."],
    tags: ["State-estimation", "Controls"],
    media: [
      { type: "video", src: "assets/LKF.mp4" },
      { type: "video", src: "assets/EKF.mp4" },
      { type: "video", src: "assets/UKF.mp4" }
      //{ type: "image", src: "assets/ProblemStatement.pdf" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Target-Tracking-throught-a-Blind-Doppler" }
    ]
  },
  {
    title: "Kinematic Analysis of Harmonic Drives",
    year: "January - July 2025",
    summary: "A matlab script which takes in profile of flexspline and wave generator teeth and and gives the animation of their tooth interaction using a cam-follower model",
    description: [],//description: ["Describe this project here."],
    tags: ["Kinematics"],
    media: [
      { type: "video", src: "assets/harmonicAnimation.mp4" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Analysis-of-Harmonic-Drives" }
    ]
  },
  {
    title: "Adaptive Angle of Attack Control",
    year: "January - April 2025",
    summary: "An adpative angle of controller to control the elevator angle to follow the reference model, along with some unmodelled dynamics",
    description: [],//description: ["Describe this project here."],
    tags: ["Robotics", "Controls"],
    media: [
      { type: "video", src: "assets/adaptiveControl.mp4" },
      { type: "video", src: "assets/adaptiveControl2.mp4" },
      { type: "image", src: "assets/ae666problemStatement.png" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Adaptive-Angle-of-Attack-Control" }
    ]
  },
  {
    title: "A module on Celestial Coordinate Systems and Time",
    year: "Summer 2023",
    summary: "A beginner friendly content on Celestial Coordinate Systems and Time, made as one of several modules which were launched as a course on Astronomy for IIT Bombay students, by IITB's Astronomy club KRITTIKA",
    description: [],//description: ["Describe this project here."],
    tags: ["Astronomy"],
    media: [
      { type: "image", src: "assets/coordinateSystem.png" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/sehgaltarshit/Krittika-Volunteer-Celestial-Coordinate-System-Time-" }
    ]
  }
];
/* =====================================================================
   2. SITE LOGIC (you normally do not need to edit below this line)
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const grid = $("#projectGrid");
const filtersEl = $("#filters");
const emptyMsg = $("#emptyMsg");
let activeTag = "All";
let query = "";

/* ---------- helpers ---------- */
function driveEmbed(id) { return `https://drive.google.com/file/d/${id}/preview`; }
function ytEmbed(id) { return `https://www.youtube-nocookie.com/embed/${id}`; }
function ytThumb(id) { return `https://img.youtube.com/vi/${id}/hqdefault.jpg`; }

function fallbackOnError(img) {
  img.addEventListener("error", () => { img.style.visibility = "hidden"; });
}

/* ---------- project cards ---------- */
function coverEl(p) {
  const m = p.media[0];
  const wrap = document.createElement("div");
  wrap.className = "card-media";
  if (!m) return wrap;

  if (m.type === "image") {
    const img = new Image(); img.src = m.src; img.alt = p.title; img.loading = "lazy";
    fallbackOnError(img); wrap.append(img);
  } else if (m.type === "youtube") {
    const img = new Image(); img.src = ytThumb(m.id); img.alt = p.title; img.loading = "lazy";
    wrap.append(img);
  } else if (m.type === "video") {
    const v = document.createElement("video");
    v.src = m.src + "#t=0.5"; v.muted = true; v.preload = "metadata"; v.playsInline = true;
    wrap.append(v);
  }
  if (p.media.some(x => x.type !== "image")) {
    const b = document.createElement("span");
    b.className = "play-badge"; b.innerHTML = '<i class="fa-solid fa-play"></i> Video';
    wrap.append(b);
  }
  return wrap;
}

function render() {
  grid.innerHTML = "";
  const q = query.trim().toLowerCase();
  const shown = PROJECTS.filter(p => {
    const tagOk = activeTag === "All" || p.tags.includes(activeTag);
    const text = (p.title + " " + p.summary + " " + p.tags.join(" ")).toLowerCase();
    return tagOk && (!q || text.includes(q));
  });

  shown.forEach(p => {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.append(coverEl(p));
    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML = `<h3></h3><span class="year"></span><p></p><div></div>`;
    $("h3", body).textContent = p.title;
    $(".year", body).textContent = p.year || "";
    $("p", body).textContent = p.summary;
    p.tags.forEach(t => {
      const s = document.createElement("span");
      s.className = "tag"; s.textContent = t;
      $("div", body).append(s);
    });
    card.append(body);
    card.addEventListener("click", () => openModal(p));
    grid.append(card);
  });
  emptyMsg.hidden = shown.length > 0;
}

function buildFilters() {
  const tags = ["All", ...new Set(PROJECTS.flatMap(p => p.tags))];
  tags.forEach(t => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "filter" + (t === "All" ? " active" : "");
    b.textContent = t;
    b.addEventListener("click", () => {
      activeTag = t;
      filtersEl.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x === b));
      render();
    });
    filtersEl.append(b);
  });
}

/* ---------- modal with gallery ---------- */
const modal = $("#modal");
const viewer = $("#mViewer");
const thumbs = $("#mThumbs");
let lastFocus = null;

function showMedia(m, thumbBtn) {
  viewer.innerHTML = "";
  if (m.type === "image") {
    const img = new Image(); img.src = m.src; img.alt = m.caption || "";
    viewer.append(img);
  } else if (m.type === "video") {
    const v = document.createElement("video");
    v.src = m.src; v.controls = true; v.playsInline = true; v.preload = "metadata";
    viewer.append(v);
  } else if (m.type === "youtube" || m.type === "drive") {
    const f = document.createElement("iframe");
    f.src = m.type === "youtube" ? ytEmbed(m.id) : driveEmbed(m.id);
    f.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    f.allowFullscreen = true; f.title = "Project video";
    viewer.append(f);
  }
  thumbs.querySelectorAll(".thumb").forEach(t => t.classList.toggle("active", t === thumbBtn));
}

function openModal(p) {
  lastFocus = document.activeElement;
  $("#mTitle").textContent = p.title;
  $("#mMeta").textContent = p.year || "";
  $("#mDesc").innerHTML = "";
  p.description.forEach(par => {
    const el = document.createElement("p"); el.textContent = par; $("#mDesc").append(el);
  });
  $("#mTags").innerHTML = "";
  p.tags.forEach(t => {
    const s = document.createElement("span"); s.className = "tag"; s.textContent = t; $("#mTags").append(s);
  });
  $("#mLinks").innerHTML = "";
  (p.links || []).forEach(l => {
    const a = document.createElement("a");
    a.href = l.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> ';
    a.append(document.createTextNode(l.label));
    $("#mLinks").append(a);
  });

  thumbs.innerHTML = "";
  p.media.forEach((m, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "thumb";
    b.setAttribute("aria-label", m.caption || `Media ${i + 1}`);
    if (m.type === "image") { const im = new Image(); im.src = m.src; im.alt = ""; fallbackOnError(im); b.append(im); }
    else if (m.type === "youtube") { const im = new Image(); im.src = ytThumb(m.id); im.alt = ""; b.append(im); }
    else b.innerHTML = '<i class="fa-solid fa-play"></i>';
    b.addEventListener("click", () => showMedia(m, b));
    thumbs.append(b);
  });
  if (p.media.length < 2) thumbs.innerHTML = "";
  if (p.media[0]) showMedia(p.media[0], thumbs.firstElementChild);
  else viewer.innerHTML = "";

  modal.hidden = false;
  document.body.classList.add("no-scroll");
  $(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  viewer.innerHTML = "";               // stops any playing video
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* ---------- search ---------- */
const searchBtn = $("#searchBtn");
const searchbar = $("#searchbar");
const searchInput = $("#searchInput");
searchBtn.addEventListener("click", () => {
  searchbar.hidden = !searchbar.hidden;
  if (!searchbar.hidden) { searchInput.focus(); }
  else { searchInput.value = ""; query = ""; render(); }
});
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  render();
  if (query) document.getElementById("projects").scrollIntoView();
});

/* ---------- dark mode ---------- */
const root = document.documentElement;
const themeBtn = $("#themeBtn");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.innerHTML = t === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- mobile menu ---------- */
const navLinks = $("#navLinks");
$("#menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* ---------- init ---------- */
$("#year").textContent = new Date().getFullYear();
buildFilters();
render();
