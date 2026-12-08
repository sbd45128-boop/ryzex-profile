// Edit only these four values to personalize your profile.
const PROFILE = {
  name: "RYZEX01",
  uid: "19368211985",
  tiktok: "https://www.tiktok.com/@ryzex01_?_r=1&_t=ZS-9C3HONl30RJ",
  youtube: "https://youtube.com/@ryzex01x?si=Bl8b9XuI8B8yr0aM"
};

document.title = `${PROFILE.name} | Gamer Profile`;
document.getElementById("uidText").textContent = PROFILE.uid;
document.getElementById("tiktokLink").href = PROFILE.tiktok;
document.getElementById("youtubeLink").href = PROFILE.youtube;
document.getElementById("year").textContent = new Date().getFullYear();

const copyButton = document.getElementById("copyUid");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.uid);
    copyButton.textContent = "COPIED!";
  } catch {
    copyButton.textContent = PROFILE.uid;
  }
  setTimeout(() => copyButton.textContent = "COPY UID", 1500);
});

// Browsers block automatic sound. Voice starts only after the visitor taps Enter.
function playWelcomeVoice() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance("Welcome to my website. Welcome to Ryzex Gaming.");
  speech.lang = "en-US";
  speech.rate = 0.92;
  speech.pitch = 0.92;
  window.speechSynthesis.speak(speech);
}

const welcome = document.getElementById("welcomeScreen");
const mainSite = document.getElementById("mainSite");
document.getElementById("enterButton").addEventListener("click", () => {
  playWelcomeVoice();
  welcome.classList.add("hide");
  mainSite.classList.add("visible");
});
document.getElementById("replayWelcome").addEventListener("click", playWelcomeVoice);

// QR panel is hidden until the visitor taps the floating MY QR button.
const modal = document.getElementById("qrModal");
const qrBox = document.getElementById("qrcode");
const statusText = document.getElementById("qrStatus");
const pageUrl = window.location.href.split("#")[0];
let qrCreated = false;

function openQr() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (!qrCreated) {
    if (window.QRCode && (pageUrl.startsWith("https://") || pageUrl.startsWith("http://"))) {
      new QRCode(qrBox, {
        text: pageUrl, width: 148, height: 148,
        colorDark: "#090609", colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });
      qrCreated = true;
    } else {
      statusText.textContent = "প্রথমে GitHub Pages-এ Website Live করে HTTPS link দিয়ে খুলুন।";
    }
  }
}
function closeQr() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.getElementById("openQr").addEventListener("click", openQr);
document.getElementById("closeQr").addEventListener("click", closeQr);
document.getElementById("qrBackdrop").addEventListener("click", closeQr);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeQr(); });

document.getElementById("downloadQr").addEventListener("click", () => {
  const image = qrBox.querySelector("img");
  const canvas = qrBox.querySelector("canvas");
  const data = image ? image.src : (canvas ? canvas.toDataURL("image/png") : "");
  if (!data) {
    statusText.textContent = "Live website খুললে QR Code তৈরি হবে।";
    return;
  }
  const link = document.createElement("a");
  link.href = data;
  link.download = `${PROFILE.name}-QR.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
});
