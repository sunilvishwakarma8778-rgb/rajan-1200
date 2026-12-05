const message = `राजन भाई 😂

अपना काम हो तो फुल स्पीड, और हमारा काम हो तो नेटवर्क गायब?

👖 जीन्स – ₹500
🚲 साइकिल रिपेयर – ₹400
🧥 कोट धुलवाने के – ₹200

💸 कुल बकाया: ₹1,100

भाई, मैसेज पढ़कर छोड़ मत देना। इस बार थोड़ा एक्शन भी लेना! पैसे से ज्यादा दोस्ती जरूरी है, लेकिन उधार लौटाना भी दोस्ती का हिस्सा है। ❤️`;

const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");
const toast = document.getElementById("toast");

function notify(text) {
  toast.textContent = text;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

musicBtn.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicBtn.textContent = "❚❚ Music बंद करो";
      musicBtn.setAttribute("aria-pressed", "true");
      notify("म्यूजिक चालू हो गया! 🎵");
    } catch {
      notify("म्यूजिक चलाने में दिक्कत हुई। दोबारा कोशिश करें।");
    }
  } else {
    audio.pause();
    musicBtn.textContent = "▶ Music चालू करो";
    musicBtn.setAttribute("aria-pressed", "false");
    notify("म्यूजिक बंद कर दिया।");
  }
});

document.getElementById("viewCase").addEventListener("click", () => {
  document.getElementById("case").scrollIntoView({behavior:"smooth"});
});

document.getElementById("scanBtn").addEventListener("click", () => {
  const text = document.getElementById("scanText");
  const btn = document.getElementById("scanBtn");
  btn.disabled = true;
  btn.textContent = "स्कैन हो रहा है...";
  text.textContent = "जीन्स... साइकिल... कोट... हिसाब मिलाया जा रहा है 🔎";
  setTimeout(() => {
    text.textContent = "रिपोर्ट मिली: ₹1,100 बाकी! राजन भाई, पेमेंट का बटन ढूँढिए 😂";
    btn.disabled = false;
    btn.textContent = "दोबारा स्कैन करो";
    notify("स्कैन पूरा! ₹1,100 बाकी 😂");
  }, 2200);
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message);
    notify("मैसेज कॉपी हो गया! 😎");
  } catch {
    const el = document.createElement("textarea");
    el.value = message;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    el.remove();
    notify("मैसेज कॉपी हो गया! 😎");
  }
});

document.getElementById("shareBtn").addEventListener("click", () => {
  window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank");
});

const scratchCard = document.getElementById("scratchCard");
const canvas = document.getElementById("scratchCanvas");

if (scratchCard && canvas) {
  const ctx = canvas.getContext("2d");

  let isScratching = false;
  let isRevealed = false;

  function setupCanvas() {
    const rect = scratchCard.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Silver scratch coating
    const gradient = ctx.createLinearGradient(
      0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#777");
    gradient.addColorStop(0.3, "#e5e5e5");
    gradient.addColorStop(0.6, "#999");
    gradient.addColorStop(1, "#555");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Scratch card text
    ctx.fillStyle = "#222";
    ctx.textAlign = "center";
    ctx.font = "bold 25px Arial";
    ctx.fillText("SCRATCH HERE", rect.width / 2, rect.height / 2);

    ctx.font = "40px Arial";
    ctx.fillText("🎁", rect.width / 2, rect.height / 2 - 55);

    ctx.font = "14px Arial";
    ctx.fillText(
      "Rajan ka secret reveal karo!",
      rect.width / 2,
      rect.height / 2 + 35
    );
  }

  function scratch(e) {
    if (!isScratching || isRevealed) return;

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.fill();

    checkScratchProgress();
  }

  function checkScratchProgress() {
    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let transparent = 0;
    let total = 0;

    // Sample pixels to keep checking lightweight
    for (let i = 3; i < pixels.length; i += 4 * 20) {
      total++;

      if (pixels[i] < 50) {
        transparent++;
      }
    }

    const progress = transparent / total;

    if (progress > 0.45) {
      revealCard();
    }
  }

  function revealCard() {
    if (isRevealed) return;

    isRevealed = true;
    isScratching = false;

    canvas.style.opacity = "0";
    canvas.style.pointerEvents = "none";
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (isRevealed) return;

    isScratching = true;
    canvas.setPointerCapture(e.pointerId);
    scratch(e);
  });

  canvas.addEventListener("pointermove", scratch);

  canvas.addEventListener("pointerup", () => {
    isScratching = false;
  });

  canvas.addEventListener("pointercancel", () => {
    isScratching = false;
  });

  setupCanvas();
}
