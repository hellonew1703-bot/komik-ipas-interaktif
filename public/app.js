const app = document.querySelector("#app");

const episodes = [
  {
    title: "Misteri Buah yang Menempel di Kulkas",
    short: "Benda magnetis dan non-magnetis",
    badge: "Pertemuan 1 · Topik A",
    summary: "Siti, Budi, dan Bu Guru Dewi mengenal benda magnetis dan non-magnetis.",
    icon: "🧲",
    artwork: "./images/episode-1",
    pageCount: 5
  },
  {
    title: "Jurus Rahasia Membuat Magnet",
    short: "Menggosok, induksi, dan elektromagnet",
    badge: "Pertemuan 2 · Topik A",
    summary: "Membuat magnet dengan cara menggosok, induksi, dan elektromagnetik.",
    icon: "🧲",
    artwork: "./images/episode-2",
    pageCount: 5
  },
  {
    title: "Kenapa Mobil Balap Budi Mogok?",
    short: "Baterai, arus tertutup, keselamatan",
    badge: "Pertemuan 3 · Topik B",
    summary: "Memeriksa baterai, rangkaian tertutup, dan keselamatan listrik.",
    icon: "🏎️",
    artwork: "./images/episode-3",
    pageCount: 5
  },
  {
    title: "Proyek Lampu Kota Cilik",
    short: "Rangkaian seri dan paralel",
    badge: "Pertemuan 4 · Topik B",
    summary: "Membandingkan rangkaian seri dan paralel serta belajar hemat energi.",
    icon: "💡",
    artwork: "./images/episode-4",
    pageCount: 5
  },
  {
    title: "Dari Kompas Hingga Kereta Melayang",
    short: "Kompas, Bumi, dan Maglev",
    badge: "Pertemuan 5 · Topik C",
    summary: "Mengenal medan magnet Bumi, kompas, dan teknologi kereta Maglev.",
    icon: "🧭",
    artwork: "./images/episode-5",
    pageCount: 5
  }
];

const quiz = [
  {
    type: "mcq",
    topic: "Magnet",
    question: "Benda yang dapat ditarik kuat oleh magnet disebut...",
    options: ["Benda magnetis", "Benda non-magnetis", "Benda transparan"],
    answer: 0,
    explanation: "Besi dan baja termasuk benda magnetis."
  },
  {
    type: "tf",
    topic: "Magnet",
    question: "Kayu dan plastik termasuk benda magnetis.",
    answer: false,
    explanation: "Kayu dan plastik tidak ditarik magnet, jadi termasuk benda non-magnetis."
  },
  {
    type: "order",
    topic: "Membuat Magnet",
    question: "Urutkan jurus membuat magnet yang dipelajari!",
    options: ["Menggosok searah", "Induksi", "Elektromagnetik"],
    answer: ["Menggosok searah", "Induksi", "Elektromagnetik"],
    explanation: "Urutannya menggosok, induksi, lalu elektromagnetik."
  },
  {
    type: "mcq",
    topic: "Listrik",
    question: "Jika baterai terpasang terbalik, arus pada rangkaian...",
    options: ["Tidak mengalir", "Selalu mengalir", "Menjadi suara"],
    answer: 0,
    explanation: "Kutub harus terpasang benar agar rangkaian tertutup terbentuk."
  },
  {
    type: "sort",
    topic: "Rangkaian",
    question: "Kelompokkan ciri rangkaian berikut!",
    left: "Seri",
    right: "Paralel",
    items: [
      ["Satu jalur", "Seri"],
      ["Jalur bercabang", "Paralel"],
      ["Satu lampu putus, semua padam", "Seri"],
      ["Tiap cabang bisa sakelar sendiri", "Paralel"]
    ],
    explanation: "Seri memakai satu jalur; paralel memiliki cabang."
  },
  {
    type: "mcq",
    topic: "Teknologi",
    question: "Kereta Maglev melayang karena memanfaatkan...",
    options: ["Gaya magnet", "Roda karet", "Mesin uap"],
    answer: 0,
    explanation: "Gaya magnet mengurangi gesekan dengan rel."
  }
];

const panelNotes = [
  [
    ["Siti", "Bu Guru Dewi, kenapa stiker magnet ini bisa menempel kuat di pintu kulkas, ya?"],
    ["Bu Guru Dewi", "Magnet punya gaya tarik! Tapi tidak semua benda bisa ditarik magnet. Yuk kita coba dekatkan ke sendok besi dan plastik."],
    ["Bu Guru Dewi", "Coba bantu Siti menebak benda mana yang termasuk benda magnetis (feromagnetik)!"],
    ["Budi", "Wah, ternyata magnet punya kutub utara dan selatan juga! Kutub senama tolak-menolak, kutub berbeda tarik-menarik."],
    ["Bu Guru Dewi", "Hebat! Sekarang kalian sudah tahu bedanya benda magnetis dan non-magnetis."]
  ],
  [
    ["Budi", "Klip kertasnya jatuh! Bagaimana cara membuat paku ini jadi magnet sementara tanpa magnet pabrik?"],
    ["Bu Guru Dewi", "Ada 3 cara: menggosok searah dengan magnet, induksi (mendekatkan benda ke magnet), dan elektromagnetik memakai lilitan kawat dan baterai."],
    ["Siti", "Kalau kita melilitkan kawat ke paku lalu menghubungkannya ke baterai, cara itu disebut apa?"],
    ["Budi", "Yeay! Pakuku berhasil menarik klip kecil! Kalau baterainya dilepas, sifat magnetnya jadi hilang ya, Bu?"],
    ["Bu Guru Dewi", "Betul sekali, Budi! Elektromagnet bersifat sementara selama arus listrik mengalir."]
  ],
  [
    ["Budi", "Mobil mainanku mogok. Mari periksa baterai dan rangkaiannya dengan teliti."],
    ["Siti", "Coba lihat arah kutub (+) dan (-) baterainya, Budi! Arus listrik mengalir pada rangkaian tertutup."],
    ["Bu Guru Dewi", "Sebelum menyalakan alat listrik, perhatikan aturan keselamatan ini ya!"],
    ["Budi", "Setelah posisi baterai dibetulkan dan rangkaiannya tertutup, mobilnya melaju lagi!"],
    ["Bu Guru Dewi", "Bagus! Selalu periksa kutub baterai dan jaga keselamatan saat bermain dengan listrik."]
  ],
  [
    ["Siti", "Bu, pada rangkaian seri ini, kenapa semua lampu mati saat satu lampu dilepas?"],
    ["Bu Guru Dewi", "Karena rangkaian seri hanya punya satu jalur arus. Pada rangkaian paralel, tiap lampu punya cabang sendiri!"],
    ["Budi", "Di kota cilik kita, lampu jalan bagusnya pakai rangkaian apa supaya bisa dinyalakan satu per satu?"],
    ["Siti", "Sekarang rumah di kota cilik kita bisa menyala terang dan hemat energi!"],
    ["Bu Guru Dewi", "Matikan lampu kalau tidak dipakai ya, itu tanda kita peduli hemat energi."]
  ],
  [
    ["Budi", "Kenapa jarum kompas selalu mengarah utara-selatan ke mana pun kita putar?"],
    ["Bu Guru Dewi", "Karena Bumi memiliki medan magnet raksasa! Jarum kompas menyesuaikan diri dengan medan magnet Bumi."],
    ["Siti", "Kereta cepat Maglev bisa melayang di atas rel tanpa roda karena memanfaatkan gaya apa?"],
    ["Budi", "Dari kompas penunjuk arah sampai kereta melayang, sains magnet seru banget!"],
    ["Bu Guru Dewi", "Selamat! Semua 5 episode sudah selesai. Yuk lanjut ke Evaluasi Akhir Bab 3!"]
  ]
];

const pageQuizzes = {
  "0-2": {
    question: "Benda manakah yang dapat ditarik kuat oleh magnet?",
    options: ["Paku dan penjepit kertas dari besi", "Penghapus karet dan penggaris plastik", "Sendok kayu dan kertas tisu"],
    answer: 0,
    success: "Benar! Besi termasuk benda magnetis (feromagnetik). +1 Bintang!",
    error: "Belum tepat. Coba ingat benda yang berbahan besi."
  },
  "1-2": {
    question: "Pembuatan magnet dengan aliran listrik pada lilitan kawat disebut...",
    options: ["Elektromagnetik", "Menggosok bolak-balik", "Induksi"],
    answer: 0,
    success: "Tepat sekali! Itu cara elektromagnetik. +1 Bintang!",
    error: "Cara ini memakai arus listrik dari baterai."
  },
  "2-3": {
    question: "Apa aturan keselamatan listrik yang tepat?",
    options: ["Jangan menyentuh sakelar atau stopkontak saat tangan basah", "Menusukkan benda logam ke stopkontak", "Menarik kabel listrik dengan kasar"],
    answer: 0,
    success: "Hebat! Tangan basah bisa menghantarkan listrik dan berbahaya. +1 Bintang!",
    error: "Ingat keselamatan diri dan hindari air dekat listrik."
  },
  "3-2": {
    question: "Rangkaian yang memiliki jalur bercabang dan lampu dapat menyala atau padam sendiri adalah...",
    options: ["Rangkaian paralel", "Rangkaian seri", "Rangkaian terbuka"],
    answer: 0,
    success: "Mantap! Rangkaian paralel memiliki jalur bercabang. +1 Bintang!",
    error: "Ingat perbedaan jalur tunggal (seri) dan bercabang (paralel)."
  },
  "4-2": {
    question: "Kereta Maglev dapat melayang tanpa roda karena memanfaatkan...",
    options: ["Gaya tolak-menolak dan tarik-menarik magnet", "Sayap pesawat terbang", "Roda karet besar"],
    answer: 0,
    success: "Hebat! Gaya magnet membuat kereta Maglev melayang. +1 Bintang!",
    error: "Ingat topik kita: pemanfaatan gaya magnet pada teknologi modern."
  }
};

const store = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
};

const solvedPanelQuizzes = new Set(store.get("solvedPanelQuizzes", []));

let state = {
  view: "cover",
  episode: 0,
  page: 0,
  quizIndex: 0,
  quizScore: 0,
  quizLocked: false
};

let completed = new Set(store.get("completedEpisodes", []));

function shell(content) {
  const topbar = state.view === "comic" ? "" : `
    <header class="topbar">
      <button class="round-button" id="homeButton" aria-label="Beranda">⌂</button>
      <div>
        <small>Belajar sambil berpetualang</small>
        <strong>IPAS Kelas V</strong>
      </div>
      <button class="round-button" id="musicButton" aria-label="Suara">♪</button>
    </header>
  `;
  app.innerHTML = `
    <div class="phone-shell">
      ${topbar}
      ${content}
    </div>
  `;
  document.querySelector("#homeButton")?.addEventListener("click", () => route("map"));
  document.querySelector("#musicButton")?.addEventListener("click", (event) => {
    event.currentTarget.classList.toggle("on");
  });
}

function route(view) {
  state.view = view;
  if (view === "cover") renderCover();
  if (view === "map") renderMap();
  if (view === "comic") renderComic();
  if (view === "ai") renderAI();
  if (view === "quiz") renderQuiz();
  if (view === "qr") renderQR();
  window.scrollTo(0, 0);
}

function renderCover() {
  shell(`
    <main class="cover">
      <div class="cover-sky"><span>☁</span><span>☁</span></div>
      <div class="floating-sparkle sparkle-one">✦</div>
      <div class="floating-sparkle sparkle-two">✿</div>
      <div class="floating-sparkle sparkle-three">★</div>
      <div class="hero-badge">BAB 3</div>
      <div class="cover-art">
        <div class="cover-sticker sticker-one">★</div>
        <div class="cover-sticker sticker-two">♡</div>
        <div class="kid">🧑🏽‍🔬</div>
        <div class="magnet">🧲</div>
      </div>
      <h1>Petualangan<br><em>Magnet & Listrik</em></h1>
      <p>Komik Interaktif IPAS Kelas V · 5 episode seru + kuis dan Sobat IPAS</p>
      <div class="cover-actions">
        <button class="start-button" id="startButton">📖 Mulai Petualangan Komik <span>➜</span></button>
        <button class="cover-secondary" id="aiButton">🤖 Tanya Sobat IPAS</button>
        <button class="cover-secondary" id="quizButton">🏆 Evaluasi Akhir Bab 3</button>
        <button class="cover-guide" id="guideButton" aria-expanded="false">💡 Petunjuk Belajar <span>▼</span></button>
        <div class="guide-card" id="guideCard" hidden>
          Pilih episode, baca setiap panel, dan jawab kuis mini untuk mendapat bintang. Setelah itu, coba Sobat IPAS atau Evaluasi Akhir Bab 3.
        </div>
      </div>
    </main>
  `);
  document.querySelector("#startButton").onclick = () => route("map");
  document.querySelector("#aiButton").onclick = () => route("ai");
  document.querySelector("#quizButton").onclick = () => {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizLocked = false;
    route("quiz");
  };
  document.querySelector("#guideButton").onclick = (event) => {
    const guide = document.querySelector("#guideCard");
    guide.hidden = !guide.hidden;
    event.currentTarget.setAttribute("aria-expanded", String(!guide.hidden));
  };
}

function renderMap() {
  const percent = Math.round((completed.size / episodes.length) * 100);

  shell(`
    <main class="map-screen">
      <div class="map-heading">
        <div><small>Peta Petualangan</small><h2>Bab 3: Magnet & Listrik</h2></div>
        <div class="progress-bubble"><b>${completed.size}/5</b><small>episode</small></div>
      </div>
      <div class="progress-track"><span style="width:${percent}%"></span></div>
      <div class="map-path">
        ${episodes.map((episode, index) => `
          <button class="episode-card map-node ${completed.has(index) ? "done" : ""}" data-node="episode" data-index="${index}">
            <div class="ep-top"><span class="ep-tag">${episode.badge}</span><span class="node-icon">${completed.has(index) ? "✓" : episode.icon}</span></div>
            <span class="ep-title">Episode ${index + 1}: ${episode.title}</span>
            <span class="ep-desc">${episode.summary}</span>
          </button>
        `).join("")}
        <button class="map-node ai-node" data-node="ai">
          <span class="node-icon">🤖</span>
          <span class="node-copy"><b>Tanya Sobat AI</b><small>Bertanya dan belajar</small></span>
        </button>
        <button class="map-node quiz-node" data-node="quiz">
          <span class="node-icon">🏆</span>
          <span class="node-copy"><b>Quiz Evaluasi</b><small>Uji pemahamanmu</small></span>
        </button>
      </div>
      <button class="reset-button" id="resetButton">Mulai Ulang Progress</button>
    </main>
  `);

  document.querySelectorAll("[data-node]").forEach((node) => {
    node.onclick = () => {
      if (node.dataset.node === "episode") openEpisode(Number(node.dataset.index));
      if (node.dataset.node === "ai") route("ai");
      if (node.dataset.node === "quiz") {
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizLocked = false;
        route("quiz");
      }
    };
  });
  document.querySelector("#resetButton").onclick = () => {
    completed = new Set();
    store.set("completedEpisodes", []);
    renderMap();
  };
}

function openEpisode(index) {
  state.episode = index;
  state.page = 0;
  route("comic");
}

function openPanel(index) {
  const boundedIndex = Math.max(0, Math.min(24, index));
  state.episode = Math.floor(boundedIndex / 5);
  state.page = boundedIndex % 5;
  renderComic();
}

function renderComic() {
  const episode = episodes[state.episode];
  const panelIndex = state.episode * episode.pageCount + state.page;
  const panelNumber = panelIndex + 1;
  const lastPanel = panelIndex === 24;
  const episodeLastPage = state.page === episode.pageCount - 1;
  const imageURL = new URL(`${episode.artwork}/page-${state.page + 1}.jpg`, import.meta.url);
  const [speaker, dialogue] = panelNotes[state.episode][state.page];
  const panelQuiz = pageQuizzes[`${state.episode}-${state.page}`];

  shell(`
    <main class="comic-screen">
      <div class="comic-heading">
        <button class="back-button" id="comicBack">‹ Peta</button>
        <b>✨ Komik Interaktifku</b>
        <div class="comic-status">
          <span class="comic-pill" id="progressBadge">${panelNumber} / 25</span>
          <span class="comic-pill">⭐ <span id="starCount">${solvedPanelQuizzes.size}</span></span>
        </div>
      </div>
      <section class="panel-area">
        <figure class="comic-frame panel-frame">
          <span class="panel-tag">Panel ${String(panelNumber).padStart(2, "0")} · Episode ${state.episode + 1}</span>
          <img src="${imageURL}" alt="${episode.title}, halaman ${state.page + 1}">
        </figure>
        <section class="dialogue-box">
          <span class="speaker-name">${speaker}</span>
          <p>${dialogue}</p>
        </section>
        ${panelQuiz ? `
          <section class="panel-quiz" aria-labelledby="panelQuizQuestion">
            <b>💡 Kuis mini</b>
            <p id="panelQuizQuestion">${panelQuiz.question}</p>
            <div class="panel-choices">
              ${panelQuiz.options.map((option, index) => `
                <button class="panel-choice" data-answer="${index}">${String.fromCharCode(65 + index)}. ${option}</button>
              `).join("")}
            </div>
            <p class="panel-feedback" id="panelFeedback" role="status" aria-live="polite"></p>
          </section>
        ` : ""}
        ${panelIndex === 5 ? `
          <section class="panel-branch">
            <b>🔀 Mau ke mana, penjelajah?</b>
            <button class="panel-choice" data-panel-target="6">🧲 Lanjut ke episode membuat magnet</button>
            <button class="panel-choice" data-panel-target="4">🔎 Lihat lagi petunjuk sebelumnya</button>
          </section>
        ` : ""}
        ${lastPanel ? `
        <section class="episode-complete">
          <b>🎉 Petualangan selesai!</b>
          <p>Kamu sudah membaca semua 25 panel.</p>
        </section>
      ` : ""}
        <div class="comic-controls">
          <button id="prevPage" ${panelIndex === 0 ? "disabled" : ""}>⬅️ Sebelumnya</button>
          <button id="nextPage">${lastPanel ? "Lanjut Evaluasi 🏆" : "Lanjut ➡️"}</button>
        </div>
      </section>
    </main>
  `);

  document.querySelector("#comicBack").onclick = () => route("map");
  document.querySelector("#prevPage").onclick = () => {
    if (panelIndex > 0) openPanel(panelIndex - 1);
  };
  document.querySelector("#nextPage").onclick = () => {
    if (episodeLastPage) {
      completed.add(state.episode);
      store.set("completedEpisodes", [...completed]);
    }
    if (!lastPanel) {
      openPanel(panelIndex + 1);
    } else {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizLocked = false;
      route("quiz");
    }
  };

  document.querySelectorAll("[data-panel-target]").forEach((button) => {
    button.addEventListener("click", () => openPanel(Number(button.dataset.panelTarget)));
  });
  document.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const feedback = document.querySelector("#panelFeedback");
      const answerIsCorrect = Number(button.dataset.answer) === panelQuiz.answer;
      feedback.textContent = answerIsCorrect ? panelQuiz.success : panelQuiz.error;
      feedback.className = `panel-feedback ${answerIsCorrect ? "is-correct" : "is-incorrect"}`;
      if (answerIsCorrect && !solvedPanelQuizzes.has(`${state.episode}-${state.page}`)) {
        solvedPanelQuizzes.add(`${state.episode}-${state.page}`);
        store.set("solvedPanelQuizzes", [...solvedPanelQuizzes]);
        document.querySelector("#starCount").textContent = solvedPanelQuizzes.size;
      }
    });
  });
}

const aiReplies = [
  { words: ["magnetis", "besi", "baja", "ditarik"], text: "Benda magnetis adalah benda yang dapat ditarik oleh magnet, misalnya paku, sendok besi, dan baja." },
  { words: ["non", "kayu", "plastik", "kertas"], text: "Kayu, plastik, dan kertas termasuk benda non-magnetis karena tidak ditarik oleh magnet." },
  { words: ["gosok", "menggosok", "searah"], text: "Cara menggosok searah: gosokkan magnet ke paku dengan arah yang sama dan tidak bolak-balik." },
  { words: ["induksi"], text: "Induksi adalah membuat benda besi mendapat sifat magnet karena pengaruh magnet yang diletakkan di dekatnya." },
  { words: ["elektromagnet", "kawat", "baterai"], text: "Elektromagnet dibuat dari paku yang dililit kawat tembaga lalu dihubungkan ke baterai. Sifatnya hilang saat arus listrik berhenti." },
  { words: ["seri"], text: "Pada rangkaian seri, lampu terpasang dalam satu jalur. Jika satu lampu putus, lampu lain ikut mati." },
  { words: ["paralel", "cabang"], text: "Pada rangkaian paralel, jalurnya bercabang. Jika satu cabang mati, lampu di cabang lain tetap menyala." },
  { words: ["kompas", "bumi", "utara"], text: "Bumi bertindak seperti magnet raksasa, sehingga jarum kompas menunjuk arah utara-selatan." },
  { words: ["maglev", "melayang"], text: "Kereta Maglev melayang dengan gaya tolak-menolak magnet, sehingga gesekan terhadap rel berkurang." }
];

function renderAI() {
  shell(`
    <main class="ai-screen">
      <div class="ai-heading"><div class="ai-avatar">🤖</div><div><small>Asisten Belajar</small><h2>Halo, aku Sobat IPAS!</h2></div></div>
      <div class="chat-box" id="chatBox">
        <div class="chat-message ai"><span>Hai! Tanyakan magnet, listrik, rangkaian, kompas, atau Maglev.</span></div>
      </div>
      <div class="quick-questions">
        <button>Apa itu benda magnetis?</button>
        <button>Bagaimana membuat magnet?</button>
        <button>Apa beda seri dan paralel?</button>
      </div>
      <form class="chat-form" id="chatForm">
        <input id="chatInput" placeholder="Tulis pertanyaanmu..." autocomplete="off" required>
        <button type="submit">➤</button>
      </form>
    </main>
  `);

  document.querySelectorAll(".quick-questions button").forEach((button) => {
    button.onclick = () => sendAI(button.textContent);
  });
  document.querySelector("#chatForm").onsubmit = (event) => {
    event.preventDefault();
    const input = document.querySelector("#chatInput");
    sendAI(input.value);
    input.value = "";
  };
}

function sendAI(question) {
  const message = question.trim();
  if (!message) return;
  const chat = document.querySelector("#chatBox");
  chat.insertAdjacentHTML("beforeend", `<div class="chat-message user"><span></span></div>`);
  chat.lastElementChild.querySelector("span").textContent = message;

  const lower = message.toLowerCase();
  const match = aiReplies.find((item) => item.words.some((word) => lower.includes(word)));
  const answer = match ? match.text : "Pertanyaanmu menarik. Baca kembali episode yang sesuai, lalu coba hubungkan jawabanmu dengan contoh dalam komik.";
  setTimeout(() => {
    chat.insertAdjacentHTML("beforeend", `<div class="chat-message ai"><span></span></div>`);
    chat.lastElementChild.querySelector("span").textContent = answer;
    chat.scrollTop = chat.scrollHeight;
  }, 180);
}

function renderQuiz() {
  if (state.quizIndex >= quiz.length) {
    shell(`
      <main class="quiz-screen result-screen">
        <div class="result-icon">🏆</div>
        <small>Evaluasi selesai</small>
        <h2>Nilai Kamu</h2>
        <div class="score-ring">${state.quizScore}/${quiz.length}</div>
        <p>${state.quizScore >= 5 ? "Luar biasa! Kamu sudah sangat paham." : "Bagus! Coba baca ulang episode yang masih sulit."}</p>
        <button class="start-button" id="quizMap">Kembali ke Peta</button>
        <button class="reset-button" id="quizAgain">Ulangi Quiz</button>
      </main>
    `);
    document.querySelector("#quizMap").onclick = () => route("map");
    document.querySelector("#quizAgain").onclick = () => {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizLocked = false;
      renderQuiz();
    };
    return;
  }

  const question = quiz[state.quizIndex];
  state.quizLocked = false;
  shell(`
    <main class="quiz-screen">
      <div class="quiz-heading">
        <button class="back-button" id="quizBack">‹ Peta</button>
        <span>${state.quizIndex + 1}/${quiz.length}</span>
      </div>
      <div class="quiz-progress"><i style="width:${((state.quizIndex + 1) / quiz.length) * 100}%"></i></div>
      <div class="topic-chip">${question.topic}</div>
      <h2>${question.question}</h2>
      <div id="quizBody"></div>
      <div class="feedback" id="quizFeedback"></div>
      <button class="start-button" id="quizNext" disabled>Lanjut ➜</button>
    </main>
  `);
  document.querySelector("#quizBack").onclick = () => route("map");

  const body = document.querySelector("#quizBody");
  if (question.type === "mcq") {
    body.className = "answer-list";
    body.innerHTML = question.options.map((option, index) =>
      `<button class="answer" data-index="${index}"><b>${"ABCD"[index]}</b><span>${option}</span></button>`
    ).join("");
  }
  if (question.type === "tf") {
    body.className = "answer-list true-false";
    body.innerHTML = `<button class="answer" data-answer="true"><b>✓</b><span>Benar</span></button><button class="answer" data-answer="false"><b>✕</b><span>Salah</span></button>`;
  }
  if (question.type === "order") {
    let chosen = [];
    body.className = "order-builder";
    body.innerHTML = `<div class="order-slots"></div><div class="order-options"></div>`;
    const draw = () => {
      const slots = body.querySelector(".order-slots");
      slots.innerHTML = question.options.map((_, index) => {
        const item = chosen[index];
        return `<button class="order-slot" data-remove="${index}" ${item ? "" : "disabled"}><b>${index + 1}</b><span>${item || "Pilih langkah"}</span></button>`;
      }).join("");
      body.querySelector(".order-options").innerHTML = question.options.map((option, index) => {
        if (chosen.includes(option)) return "";
        return `<button class="order-option" data-option="${index}">${option}</button>`;
      }).join("");
      body.querySelectorAll("[data-option]").forEach((button) => {
        button.onclick = () => {
          if (state.quizLocked) return;
          chosen.push(question.options[Number(button.dataset.option)]);
          draw();
          if (chosen.length === question.options.length) {
            const correct = chosen.every((item, index) => item === question.answer[index]);
            finishQuizAnswer(correct);
          }
        };
      });
      body.querySelectorAll("[data-remove]").forEach((button) => {
        button.onclick = () => {
          if (state.quizLocked) return;
          chosen.splice(Number(button.dataset.remove), 1);
          document.querySelector("#quizNext").disabled = true;
          draw();
        };
      });
    };
    draw();
  }
  if (question.type === "sort") {
    let assignments = {};
    body.className = "sort-builder";
    body.innerHTML = `
      <div class="sort-pool">${question.items.map((item, index) =>
        `<button class="sort-item" data-item="${index}" data-selected="false">${item[0]}</button>`
      ).join("")}</div>
      <div class="sort-bins">
        <button class="sort-bin" data-bin="${question.left}"><b>${question.left}</b><span></span></button>
        <button class="sort-bin" data-bin="${question.right}"><b>${question.right}</b><span></span></button>
      </div>
    `;
    let selected = null;
    body.querySelectorAll(".sort-item").forEach((item) => {
      item.onclick = () => {
        if (state.quizLocked) return;
        body.querySelectorAll(".sort-item").forEach((button) => button.classList.remove("selected"));
        item.classList.add("selected");
        selected = Number(item.dataset.item);
      };
    });
    body.querySelectorAll(".sort-bin").forEach((bin) => {
      bin.onclick = () => {
        if (state.quizLocked || selected === null) return;
        const item = question.items[selected];
        assignments[selected] = bin.dataset.bin;
        bin.querySelector("span").insertAdjacentHTML("beforeend", `<i data-back="${selected}">${item[0]} ×</i>`);
        body.querySelector(`[data-item="${selected}"]`).style.display = "none";
        selected = null;
        if (Object.keys(assignments).length === question.items.length) {
          const correct = question.items.every((item, index) => assignments[index] === item[1]);
          finishQuizAnswer(correct);
        }
      };
    });
  }

  body.querySelectorAll("[data-index]").forEach((button) => {
    button.onclick = () => {
      if (state.quizLocked) return;
      const correct = Number(button.dataset.index) === question.answer;
      body.querySelectorAll("[data-index]").forEach((option) => {
        if (Number(option.dataset.index) === question.answer) option.classList.add("correct");
      });
      if (!correct) button.classList.add("wrong");
      finishQuizAnswer(correct);
    };
  });
  body.querySelectorAll("[data-answer]").forEach((button) => {
    button.onclick = () => {
      if (state.quizLocked) return;
      const selected = button.dataset.answer === "true";
      const correct = selected === question.answer;
      body.querySelectorAll("[data-answer]").forEach((option) => {
        const value = option.dataset.answer === "true";
        if (value === question.answer) option.classList.add("correct");
      });
      if (!correct) button.classList.add("wrong");
      finishQuizAnswer(correct);
    };
  });

  function finishQuizAnswer(correct) {
    if (state.quizLocked) return;
    state.quizLocked = true;
    if (correct) state.quizScore += 1;
    const feedback = document.querySelector("#quizFeedback");
    feedback.className = `feedback ${correct ? "correct" : "wrong"}`;
    feedback.textContent = `${correct ? "✅ Benar!" : "❌ Belum tepat."} ${question.explanation}`;
    document.querySelector("#quizNext").disabled = false;
  }

  document.querySelector("#quizNext").onclick = () => {
    state.quizIndex += 1;
    renderQuiz();
  };
}

function renderQR() {
  const url = `${location.origin}${location.pathname}`;
  shell(`
    <main class="qr-screen">
      <h2>Bagikan Kode QR</h2>
      <p>Gunakan menu Bagikan atau QR Chrome dari URL berikut.</p>
      <div class="qr-url">${url}</div>
      <button class="start-button" id="copyUrl">Salin URL</button>
      <button class="reset-button" id="backMap">Kembali ke Peta</button>
    </main>
  `);
  document.querySelector("#copyUrl").onclick = async () => {
    await navigator.clipboard?.writeText(url);
  };
  document.querySelector("#backMap").onclick = () => route("map");
}

route("cover");
