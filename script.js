const SpeechRecognitionAPI =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const btn = document.querySelector(".control.record");
const copyBtn = document.querySelector(".control.copy");
const clearBtn = document.querySelector(".control.clear");
const message = document.querySelector(".message");
const transcriptWrap = document.querySelector(".transcript-wrap");
const statusDot = document.querySelector(".status-dot");
const statusText = document.querySelector(".status-text");
const wordCountEl = document.querySelector(".word-count");
const toast = document.querySelector(".toast");
const btnLabel = btn.querySelector(".btn-label");

let recognize = null;
let toastTimer = null;

function showToast(text, variant = "") {
  toast.textContent = text;
  toast.className = "toast show" + (variant ? " " + variant : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.className = "toast" + (variant ? " " + variant : "");
  }, 2200);
}

function updateMeta() {
  const text = message.innerText.trim();
  const words = text ? text.split(/\s+/).length : 0;
  wordCountEl.textContent = `${words} word${words === 1 ? "" : "s"}`;
  transcriptWrap.classList.toggle("has-content", text.length > 0);
}

function setRecordingUI(isRecording) {
  if (isRecording) {
    btn.classList.remove("record");
    btn.classList.add("pause");
    btnLabel.textContent = "Stop";
    btn.setAttribute("aria-label", "Stop recording");
    statusDot.dataset.status = "recording";
    statusText.textContent = "Recording…";
  } else {
    btn.classList.remove("pause");
    btn.classList.add("record");
    btnLabel.textContent = "Record";
    btn.setAttribute("aria-label", "Start recording");
    statusDot.dataset.status = "idle";
    statusText.textContent = "Idle";
  }
}

function recordVoice() {
  if (!recognize) return;
  const isIdle = btn.classList.contains("record");

  try {
    if (isIdle) {
      recognize.start();
      setRecordingUI(true);
    } else {
      recognize.userStopped = true;
      recognize.stop();
      setRecordingUI(false);
    }
  } catch (err) {
    showToast("Could not toggle recording. Try again.", "error");
  }
}

function setVoiceToText(e) {
  let finalText = "";
  for (let i = e.resultIndex; i < e.results.length; i++) {
    if (e.results[i].isFinal) {
      finalText += e.results[i][0].transcript;
    }
  }
  if (finalText) {
    if (message.innerText && !message.innerText.endsWith(" ")) {
      message.innerText += " ";
    }
    message.innerText += finalText;
    transcriptWrap.scrollTop = transcriptWrap.scrollHeight;
    updateMeta();
  }
}

function continueRecord() {
  if (!recognize) return;
  if (recognize.userStopped) {
    recognize.userStopped = false;
    return;
  }
  if (btn.classList.contains("pause")) {
    try {
      recognize.start();
    } catch (err) {
    }
  }
}

function handleError(e) {
  if (e.error === "not-allowed" || e.error === "service-not-allowed") {
    showToast("Microphone permission denied.", "error");
    setRecordingUI(false);
  } else if (e.error === "no-speech") {
  } else if (e.error === "aborted") {
  } else {
    showToast(`Recognition error: ${e.error}`, "error");
  }
}

async function copyTranscript() {
  const text = message.innerText.trim();
  if (!text) {
    showToast("Nothing to copy yet.");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied to clipboard", "success");
  } catch {
    showToast("Could not copy.", "error");
  }
}

function clearTranscript() {
  if (!message.innerText.trim()) return;
  message.innerText = "";
  updateMeta();
  showToast("Cleared");
}

function setUpVoice() {
  if (!SpeechRecognitionAPI) {
    showToast("Speech recognition not supported in this browser.", "error");
    btn.disabled = true;
    statusText.textContent = "Unsupported";
    return;
  }

  recognize = new SpeechRecognitionAPI();
  recognize.lang = "th-TH";
  recognize.continuous = true;
  recognize.interimResults = false;
  recognize.userStopped = false;

  btn.addEventListener("click", recordVoice);
  copyBtn.addEventListener("click", copyTranscript);
  clearBtn.addEventListener("click", clearTranscript);
  recognize.addEventListener("result", setVoiceToText);
  recognize.addEventListener("end", continueRecord);
  recognize.addEventListener("error", handleError);

  updateMeta();
}

setUpVoice();
