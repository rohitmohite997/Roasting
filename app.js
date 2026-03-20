const roastsByLang = {
  hindi: [
    "{name} class me aata hai bas attendance ke liye 💀",
    "{name} ka dimaag abhi bhi loading screen pe atka hai 🤡",
    "{name} ka focus WiFi signal se bhi weak hai 📶",
    "{name} group project me bas naam ke liye hota hai 😂",
    "{name} ka brain exam ke time hang ho jata hai 💀",
    "{name} padhaai se zyada excuses me expert hai 🤡",
    "{name} ka notebook itna clean hai jaise naya ho 😭",
    "{name} ka confidence aur marks kabhi match nahi karte 💀",
    "{name} class me silent mode pe rehta hai 📵",
    "{name} ka future uske notes ki tarah blank hai 🤡",

    "{name} assignment tab karta hai jab teacher already gussa ho 💀",
    "{name} ka dimaag buffering me rehta hai 🔄",
    "{name} ka answer sunke Google bhi confuse ho jaye 🤡",
    "{name} ka logic sirf usko hi samajh aata hai 😂",
    "{name} class ka permanent backbencher hai 💀",
    "{name} ka brain airplane mode pe rehta hai ✈️",
    "{name} padhaai ko ignore karne me topper hai 🤡",
    "{name} ka focus 2 second se zyada tikta hi nahi 😭",
    "{name} har baar bolta hai ‘kal se pakka’ 😂",
    "{name} ka homework hamesha ‘almost done’ hota hai 💀",

    "{name} ka dimaag exam hall me chhutti pe chala jata hai 🤡",
    "{name} class me aata hai par samajh kuch nahi aata 😂",
    "{name} ka brain outdated software pe chal raha hai 💀",
    "{name} ka attention span reel se bhi chhota hai 🤡",
    "{name} ka answer sunke teacher bhi rethink karte hain 😂",
    "{name} ka dimaag restart karne ki zarurat hai 💀",
    "{name} class ka ‘loading… please wait’ banda hai 🤡",
    "{name} ka performance hamesha ‘try again later’ hota hai 😂",
    "{name} ka brain slow internet pe chal raha hai 💀",
    "{name} ka focus permanently lost hai 🤡",

    "{name} ka dimaag Google search bhi fail kar de 😂",
    "{name} ka logic science ke against hai 💀",
    "{name} class me sirf body aati hai, brain nahi 🤡",
    "{name} ka concentration 0% pe atka hai 😂",
    "{name} ka dimaag hang ho ke restart bhi nahi hota 💀",
    "{name} ka answer sunke silence hi best option lagta hai 🤡",
    "{name} ka brain low battery pe chal raha hai 🔋",
    "{name} ka focus kabhi stable nahi hota 😂",
    "{name} ka dimaag exam ke time invisible ho jata hai 💀",
    "{name} ka performance hamesha ‘loading’ rehta hai 🤡",

    "{name} ka brain background me hi run karta hai 😂",
    "{name} ka dimaag upgrade ki zarurat me hai 💀",
    "{name} ka answer sunke teacher ka patience test hota hai 🤡",
    "{name} ka focus permanent vacation pe hai 😂",
    "{name} ka brain slow motion me chalta hai 💀",
    "{name} ka output hamesha unexpected hota hai 🤡",
    "{name} ka dimaag lagta hai trial version pe hai 😂",
    "{name} ka concentration error 404 hai 💀",
    "{name} itna likhta hai, notebook bhi confuse ho jati hai 😂",
    "{name} acche hai, bas thoda der se batate hai 😅"
  ],
  english: [
    "{name} shows up just to mark attendance 💀",
    "{name}'s brain is still on the loading screen 🤡",
    "{name}'s focus is weaker than the WiFi signal 📶",
    "{name} is in the group project for the name only 😂",
    "{name} brain hangs during exams 💀",
    "{name} is more expert in making excuses than studying 🤡",
    "{name}'s notebook is too clean to be real 😭",
    "{name}'s confidence never matches the marks 💀",
    "{name} stays on silent mode in class 📵",
    "{name}'s future is as blank as their notes 🤡",
  ],
};

const uiText = {
  hindi: {
    tagline: "just for fun 😄",
    placeholder: "Naam tho daal",
    roast: "Roast",
    next: "Agala dekoge? ",
    copy: "Copy",
    share: "Share",
    voice: "Voice",
    voiceSpeaking: "Bol raha hai...",
    light: "Light",
    dark: "Dark",
    empty: "Naam toh daal 😑"
  },
  english: {
    tagline: "Just for fun 😄",
    placeholder: "name please",
    roast: "Roast",
    next: "Next roast",
    copy: "Copy",
    share: "Share",
    voice: "Voice",
    voiceSpeaking: "Speaking...",
    light: "Light",
    dark: "Dark",
    empty: "Please type a name 😑"
  },
};

const roastHistory = [];

function addHistory(roastText) {
  roastHistory.unshift(roastText);
  if (roastHistory.length > 50) roastHistory.pop();
  updateHistoryUi();
}

function updateHistoryUi() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";
  roastHistory.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function generateRoast() {
  const lang = document.getElementById("langSelect").value;
  const texts = uiText[lang] || uiText.english;
  const name = document.getElementById("name").value.trim();
  const outputElm = document.getElementById("output");
  const voiceBtn = document.getElementById("voiceBtn");

  if (name === "") {
    outputElm.innerText = texts.empty;
    voiceBtn.disabled = true;
    document.getElementById("copyBtn").disabled = true;
    return;
  }

  const list = roastsByLang[lang] || roastsByLang.english;
  const randomRoast = list[Math.floor(Math.random() * list.length)];
  const finalRoast = randomRoast.replaceAll("{name}", name);

  outputElm.innerText = finalRoast;
  document.getElementById("copyBtn").disabled = false;
  voiceBtn.disabled = false;
  addHistory(finalRoast);
}

function roast() {
  generateRoast();
}

function nextRoast() {
  generateRoast();
}

function copyRoast() {
  const output = document.getElementById("output").innerText;
  if (!output) return;

  navigator.clipboard.writeText(output).then(() => {
    const btn = document.getElementById("copyBtn");
    const original = btn.innerText;
    btn.innerText = "Copied!";
    setTimeout(() => (btn.innerText = original), 1200);
  });
}

function speakRoast() {
  const output = document.getElementById("output").innerText.trim();
  if (!output) return;

  if (!window.speechSynthesis) {
    alert("Voice is not supported in this browser.");
    return;
  }

  const lang = document.getElementById("langSelect").value;
  const texts = uiText[lang] || uiText.english;
  const btn = document.getElementById("voiceBtn");
  const original = btn.innerText;

  const cleanText = output
    .replace(/\p{Extended_Pictographic}|[\u2600-\u27BF]/gu, "")
    .trim();

  if (!cleanText) {
    alert("No readable words available for voice output.");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = lang === "hindi" ? "hi-IN" : "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1.1;

  const voices = speechSynthesis.getVoices() || [];

  const hindiPrefer = [
    "Hindi",
    "Google Hindi",
    "Microsoft Kalpana Desktop - Hindi (India)",
    "Karina",
    "Lekha",
    "Ravi"
  ];

  const englishPrefer = [
    "Google US English",
    "Microsoft Zira Desktop - English (United States)",
    "Amazon Polly Matthew",
    "Amazon Polly Joanna"
  ];

  let selectedVoice = null;

  if (lang === "hindi") {
    selectedVoice = voices.find((v) => hindiPrefer.includes(v.name));
    if (!selectedVoice) {
      selectedVoice = voices.find((v) => v.lang.toLowerCase().startsWith("hi"));
    }
  } else {
    selectedVoice = voices.find((v) => englishPrefer.includes(v.name));
    if (!selectedVoice) {
      selectedVoice = voices.find((v) => v.lang.toLowerCase().startsWith("en"));
    }
  }

  // final fallback to any voice if preferred not found
  utterance.voice = selectedVoice || voices[0] || null;


  btn.disabled = true;
  btn.innerText = texts.voiceSpeaking;

  utterance.onend = () => {
    btn.disabled = false;
    btn.innerText = original;
  };

  utterance.onerror = () => {
    btn.disabled = false;
    btn.innerText = original;
    alert("Voice playback failed. Please try again.");
  };

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function updateUiText() {
  const lang = document.getElementById("langSelect").value;
  const text = uiText[lang] || uiText.english;

  document.getElementById("tagline").innerText = text.tagline;
  document.getElementById("name").placeholder = text.placeholder;
  document.getElementById("roastBtn").innerText = text.roast;
  document.getElementById("nextBtn").innerText = text.next;
  document.getElementById("copyBtn").innerText = text.copy;
  document.getElementById("themeBtn").innerText =
    document.body.classList.contains("light") ? text.dark : text.light;
}
function updateThemeButton() {
  const lang = document.getElementById("langSelect").value;
  const text = uiText[lang] || uiText.english;
  const btn = document.getElementById("themeBtn");
  btn.innerText = document.body.classList.contains("light") ? text.dark : text.light;
}

function toggleTheme() {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "roastTheme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
  updateThemeButton();
}

function resetApp() {
  document.getElementById("name").value = "";
  document.getElementById("output").innerText = "";
  document.getElementById("copyBtn").disabled = true;
  document.getElementById("voiceBtn").disabled = !window.speechSynthesis;
  roastHistory.length = 0;
  updateHistoryUi();
  console.log("App reset: voice", !!window.speechSynthesis, "history cleared");
}

function updateLanguage() {
  const lang = document.getElementById("langSelect").value;
  localStorage.setItem("roastLang", lang);
  updateUiText();
}

function initTheme() {
  const saved = localStorage.getItem("roastTheme") || "dark";
  if (saved === "light") document.body.classList.add("light");
  updateThemeButton();
}

function initLanguage() {
  const saved = localStorage.getItem("roastLang");
  const lang = saved === "english" ? "english" : "hindi";
  localStorage.setItem("roastLang", lang);
  const select = document.getElementById("langSelect");
  select.value = lang;
  updateUiText();

  // Initialize roast UI state
  document.getElementById("copyBtn").disabled = true;

  // Voice support may be unavailable in some browsers/platforms
  const voiceBtn = document.getElementById("voiceBtn");
  if (!window.speechSynthesis) {
    voiceBtn.disabled = true;
    voiceBtn.title = "Voice not supported on this browser";
  } else {
    voiceBtn.disabled = true;
    voiceBtn.title = "";

    const voices = speechSynthesis.getVoices() || [];
    if (voices.length > 0) {
      voiceBtn.disabled = false;
    }

    speechSynthesis.onvoiceschanged = () => {
      const voicesUpdated = speechSynthesis.getVoices() || [];
      if (voicesUpdated.length > 0) {
        voiceBtn.disabled = false;
      }
    };
  }
}

// Allow pressing Enter in the input to generate a roast
document.getElementById("name").addEventListener("keydown", (e) => {
  if (e.key === "Enter") roast();
});

// Update UI when the language changes
document.getElementById("langSelect").addEventListener("change", updateLanguage);

initTheme();
initLanguage();
