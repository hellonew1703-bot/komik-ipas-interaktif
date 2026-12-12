const app = document.querySelector("#app");

const episodes = [
  {
    title: "Misteri Buah yang Menempel di Kulkas",
    short: "Benda magnetis dan non-magnetis",
    icon: "🧲",
    artwork: "./images/episode-1",
    pageCount: 5
  },
  {
    title: "Jurus Rahasia Membuat Magnet",
    short: "Menggosok, induksi, dan elektromagnet",
    icon: "🧲",
    artwork: "./images/episode-2",
    pageCount: 5
  },
  {
    title: "Kenapa Mobil Balap Budi Mogok?",
    short: "Baterai, arus tertutup, keselamatan",
    icon: "🏎️",
    artwork: "./images/episode-3",
    pageCount: 5
  },
  {
    title: "Proyek Lampu Kota Cilik",
    short: "Rangkaian seri dan paralel",
    icon: "💡",
    artwork: "./images/episode-4",
    pageCount: 5
  },
  {
    title: "Dari Kompas Hingga Kereta Melayang",
    short: "Kompas, Bumi, dan Maglev",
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
    ["Narator", "Petualangan dimulai! Amati buah dan benda-benda di sekitar kulkas."],
    ["Budi", "Menurutmu, apakah semua benda bisa ditarik magnet? Yuk perhatikan petunjuk gambarnya."],
    ["Sobat IPAS", "Tantangan kecil! Pilih benda yang biasanya tertarik kuat oleh magnet."],
    ["Siti", "Coba bandingkan benda dari logam dengan benda dari plastik atau kayu."],
    ["Narator", "Ingat: besi dan baja mudah ditarik magnet, sedangkan plastik dan kayu tidak."]
  ],
  [
    ["Bu Dewi", "Sekarang kita belajar beberapa cara sederhana untuk membuat magnet."],
    ["Budi", "Amati bagaimana magnet digosokkan pada paku dengan arah yang sama."],
    ["Narator", "Ada juga cara induksi: benda besi dapat memiliki sifat magnet saat didekatkan ke magnet."],
    ["Sobat IPAS", "Tantangan! Cara mana yang memakai kumparan dan arus listrik?"],
    ["Siti", "Elektromagnet menjadi magnet saat arus mengalir dan dapat kehilangan sifat magnetnya saat arus berhenti."]
  ],
  [
    ["Budi", "Mobil mainanku mogok. Mari periksa baterai dan rangkaiannya dengan teliti."],
    ["Bu Dewi", "Baterai punya kutub positif dan negatif. Perhatikan tanda pada tempat baterai."],
    ["Narator", "Arus listrik mengalir jika rangkaiannya tersambung membentuk jalur tertutup."],
    ["Sobat IPAS", "Tantangan keselamatan! Pilih tindakan yang paling aman saat menggunakan listrik."],
    ["Bu Dewi", "Jangan sentuh listrik dengan tangan basah dan jangan bermain dekat instalasi listrik."]
  ],
  [
    ["Siti", "Kota kecil kita punya lampu-lampu yang perlu dinyalakan."],
    ["Budi", "Pada rangkaian seri, semua lampu tersambung pada satu jalur."],
    ["Sobat IPAS", "Tantangan! Pilih ciri rangkaian paralel yang tepat."],
    ["Bu Dewi", "Rangkaian paralel memiliki cabang sehingga lampu lain dapat tetap menyala jika satu cabang mati."],
    ["Narator", "Gunakan sakelar seperlunya dan biasakan menghemat energi."]
  ],
  [
    ["Budi", "Jarum kompas membantu kita mengenali arah."],
    ["Bu Dewi", "Bumi memiliki medan magnet yang membuatnya bertindak seperti magnet raksasa."],
    ["Sobat IPAS", "Tantangan terakhir! Gaya apa yang dimanfaatkan kereta Maglev agar dapat melayang?"],
    ["Siti", "Teknologi terus berkembang untuk membantu manusia bepergian dan menjelajah."],
    ["Narator", "Hebat, petualangan magnet dan listrik sudah selesai. Terus semangat belajar!"]
  ]
];

const pageQuizzes = {
  "0-2": {
    question: "Benda manakah yang biasanya tertarik kuat oleh magnet?",
    options: ["Paku besi", "Penghapus karet", "Sumpit kayu"],
    answer: 0,
    success: "Tepat! Besi mudah ditarik magnet. ⭐",
    error: "Belum tepat. Cari benda yang terbuat dari besi."
  },
  "1-3": {
    question: "Cara membuat magnet yang menggunakan kumparan dan arus listrik disebut...",
    options: ["Menggosok searah", "Induksi", "Elektromagnetik"],
    answer: 2,
    success: "Betul! Itu adalah cara elektromagnetik. ⭐",
    error: "Coba ingat cara yang memakai kumparan dan baterai."
  },
  "2-3": {
    question: "Manakah kebiasaan yang aman saat menggunakan listrik?",
    options: ["Menyentuh stopkontak dengan tangan basah", "Meminta bantuan orang dewasa saat perlu", "Menumpuk banyak steker"],
    answer: 1,
    success: "Bagus! Keselamatan listrik selalu penting. ⭐",
    error: "Pilih tindakan yang menjaga tubuh tetap aman."
  },
  "3-2": {
    question: "Apa ciri rangkaian paralel?",
    options: ["Hanya memiliki satu jalur", "Memiliki jalur bercabang", "Semua lampu pasti mati bersama"],
    answer: 1,
    success: "Benar! Rangkaian paralel memiliki cabang. ⭐",
    error: "Pikirkan rangkaian yang memiliki lebih dari satu jalur."
  },
  "4-2": {
    question: "Kereta Maglev memanfaatkan gaya apa agar dapat melayang?",
    options: ["Gaya magnet", "Gaya gesek roda", "Gaya pegas"],
    answer: 0,
    success: "Hebat! Maglev memanfaatkan gaya magnet. ⭐",
    error: "Petunjuknya ada pada nama materi petualangan kita."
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
      <p>Baca komik, selesaikan tantangan, dan uji pemahamanmu!</p>
      <button class="start-button" id="startButton">Mulai Petualangan <span>➜</span></button>
    </main>
  `);
  document.querySelector("#startButton").onclick = () => route("map");
}

function renderMap() {
  const percent = Math.round((completed.size / episodes.length) * 100);
  const nodes = episodes.map((episode, index) => `
    <button class="map-node ${completed.has(index) ? "done" : ""}" data-node="episode" data-index="${index}">
      <span class="node-icon">${completed.has(index) ? "✓" : episode.icon}</span>
      <span class="node-copy"><b>Episode ${index + 1}</b><small>${episode.title}</small></span>
    </button>
  `).join("");

  shell(`
    <main class="map-screen">
      <div class="map-heading">
        <div><small>Peta Petualangan</small><h2>Bab 3: Magnet & Listrik</h2></div>
        <div class="progress-bubble"><b>${completed.size}/5</b><small>episode</small></div>
      </div>
      <div class="progress-track"><span style="width:${percent}%"></span></div>
      <div class="map-path">
        ${nodes}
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
          <button id="nextPage">${lastPanel ? "Selesai 🎉" : "Lanjut ➡️"}</button>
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
      route("map");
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
