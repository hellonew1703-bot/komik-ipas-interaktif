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
  app.innerHTML = `
    <div class="phone-shell">
      <header class="topbar">
        <button class="round-button" id="homeButton" aria-label="Beranda">⌂</button>
        <div>
          <small>Belajar sambil berpetualang</small>
          <strong>IPAS Kelas V</strong>
        </div>
        <button class="round-button" id="musicButton" aria-label="Suara">♪</button>
      </header>
      ${content}
    </div>
  `;
  document.querySelector("#homeButton").onclick = () => route("map");
  document.querySelector("#musicButton").onclick = (event) => {
    event.currentTarget.classList.toggle("on");
  };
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

function renderComic() {
  const episode = episodes[state.episode];
  const lastPage = state.page === episode.pageCount - 1;
  const imageURL = new URL(`${episode.artwork}/page-${state.page + 1}.jpg`, import.meta.url);

  shell(`
    <main class="comic-screen">
      <div class="comic-heading">
        <button class="back-button" id="comicBack">‹ Peta</button>
        <b>Episode ${state.episode + 1} · ${state.page + 1}/${episode.pageCount}</b>
        <span>${episode.icon}</span>
      </div>
      <figure class="comic-frame">
        <img src="${imageURL}" alt="${episode.title}, halaman ${state.page + 1}">
        <figcaption>Halaman ${state.page + 1} dari ${episode.pageCount}</figcaption>
      </figure>
      ${lastPage ? `
        <section class="episode-complete">
          <b>Episode selesai!</b>
          <p>${episode.title}</p>
        </section>
      ` : ""}
      <div class="comic-controls">
        <button id="prevPage" ${state.page === 0 ? "disabled" : ""}>‹ Sebelumnya</button>
        <div class="dot-row">${episode.pageCount ? Array.from({ length: episode.pageCount }, (_, i) => `<i class="${i === state.page ? "active" : ""}"></i>`).join("") : ""}</div>
        <button id="nextPage">${lastPage ? "Lanjut ➜" : "Berikutnya ›"}</button>
      </div>
    </main>
  `);

  document.querySelector("#comicBack").onclick = () => route("map");
  document.querySelector("#prevPage").onclick = () => {
    if (state.page > 0) {
      state.page -= 1;
      renderComic();
    }
  };
  document.querySelector("#nextPage").onclick = () => {
    if (!lastPage) {
      state.page += 1;
      renderComic();
    } else {
      completed.add(state.episode);
      store.set("completedEpisodes", [...completed]);
      if (state.episode < episodes.length - 1) openEpisode(state.episode + 1);
      else route("map");
    }
  };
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
