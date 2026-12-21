document.addEventListener("DOMContentLoaded", () => {
  const destinationInput = document.getElementById("destination");
  const destinationButton = document.getElementById("check-destination");
  const destinationFeedback = document.getElementById("destination-feedback");
  const telegramLink = document.getElementById("telegram-one");

  const keyInput = document.getElementById("key");
  const keyButton = document.getElementById("check-key");
  const keyFeedback = document.getElementById("key-feedback");
  const decodedMessage = document.getElementById("decoded-message");
  const nextStage = document.getElementById("next-stage");

  // Stage 1: verify the decoded Telegram address.
  if (destinationButton && destinationInput && destinationFeedback && telegramLink) {
    destinationButton.addEventListener("click", () => {
      const answer = destinationInput.value.trim();
      const correct = "https://t.me/+-JhKQrM4AEAyNzNi";

      if (answer === correct) {
        destinationFeedback.textContent = "TRACE VERIFIED. DESTINATION RECOVERED.";
        destinationFeedback.classList.add("success");
        telegramLink.classList.remove("hidden");
      } else {
        destinationFeedback.textContent = "TRACE REJECTED. THE ADDRESS IS INCORRECT.";
        destinationFeedback.classList.remove("success");
        telegramLink.classList.add("hidden");
      }
    });

    destinationInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") destinationButton.click();
    });
  }

  // Stage 2: verify the Vigenere key.
  if (keyButton && keyInput && keyFeedback && decodedMessage && nextStage) {
    keyButton.addEventListener("click", () => {
      const answer = keyInput.value.trim().toUpperCase();

      if (answer === "CICADA") {
        keyFeedback.textContent = "KEY ACCEPTED. MESSAGE RECOVERED.";
        keyFeedback.classList.add("success");
        decodedMessage.classList.remove("hidden");
        nextStage.classList.remove("hidden");
      } else {
        keyFeedback.textContent = "ACCESS DENIED. WRONG PATTERN.";
        keyFeedback.classList.remove("success");
        decodedMessage.classList.add("hidden");
        nextStage.classList.add("hidden");
      }
    });

    keyInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") keyButton.click();
    });
  }

  // Clock in the archive header.
  const clock = document.getElementById("clock");
  function updateClock() {
    if (!clock) return;
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("en-GB", { hour12: false });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Countdown to April 30, 2027, local time.
  const countdown = document.getElementById("countdown");
  const targetDate = new Date(2027, 3, 30, 0, 0, 0).getTime();

  function updateCountdown() {
    if (!countdown) return;

    const distance = targetDate - Date.now();

    if (distance <= 0) {
      countdown.innerHTML = "<div class='countdown-ended'>THE SIGNAL IS HERE.</div>";
      return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (daysEl) daysEl.textContent = String(days).padStart(3, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
