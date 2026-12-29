// Robot cititor — Text-to-Speech (Web Speech API)

const TTS = {
  utterance: null,
  isSpeaking: false,
  isPaused: false,
  currentText: "",
  currentTitle: "",

  init() {
    if (!("speechSynthesis" in window)) {
      console.warn("Text-to-Speech nu este suportat în acest browser.");
      return false;
    }
    return true;
  },

  speak(text, title = "Text selectat") {
    if (!this.init()) {
      alert("Browserul tău nu suportă citirea vocală. Încearcă Chrome sau Edge.");
      return;
    }

    this.stop();

    this.currentText = text;
    this.currentTitle = title;

    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.lang = "ro-RO";
    this.utterance.rate = parseFloat(document.getElementById("ttsRate")?.value || 0.95);
    this.utterance.pitch = 1.0;
    this.utterance.volume = 1.0;

    // Încearcă voce română dacă e disponibilă
    const voices = speechSynthesis.getVoices();
    const roVoice = voices.find(v => v.lang.startsWith("ro"));
    if (roVoice) this.utterance.voice = roVoice;

    this.utterance.onstart = () => {
      this.isSpeaking = true;
      this.isPaused = false;
      this.updateBar(true);
    };

    this.utterance.onend = () => {
      this.isSpeaking = false;
      this.isPaused = false;
      this.updateBar(false);
    };

    this.utterance.onerror = () => {
      this.isSpeaking = false;
      this.updateBar(false);
    };

    speechSynthesis.speak(this.utterance);
  },

  pause() {
    if (this.isSpeaking && !this.isPaused) {
      speechSynthesis.pause();
      this.isPaused = true;
    }
  },

  resume() {
    if (this.isPaused) {
      speechSynthesis.resume();
      this.isPaused = false;
    }
  },

  stop() {
    speechSynthesis.cancel();
    this.isSpeaking = false;
    this.isPaused = false;
    this.updateBar(false);
  },

  updateBar(show) {
    const bar = document.getElementById("ttsBar");
    const titleEl = document.getElementById("ttsTitle");
    if (!bar) return;

    if (show) {
      bar.classList.add("visible");
      if (titleEl) titleEl.textContent = this.currentTitle;
    } else {
      bar.classList.remove("visible");
    }
  },

  setRate(rate) {
    if (this.utterance) {
      this.utterance.rate = rate;
    }
  }
};

// Încarcă vocile (unele browsere le încarcă asincron)
if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}
