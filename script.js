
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

  // STAGE 1
  if (destinationButton) {
    destinationButton.addEventListener("click", () => {
      const answer = destinationInput.value.trim();
      const correct = "https://t.me/+-JhKQrM4AEAyNzNi";

      if (answer === correct) {
        destinationFeedback.textContent =
          "TRACE VERIFIED. DESTINATION RECOVERED.";
        destinationFeedback.classList.add("success");
        telegramLink.classList.remove("hidden");
      } else {
        destinationFeedback.textContent =
          "TRACE REJECTED. THE ADDRESS IS INCORRECT.";
        destinationFeedback.classList.remove("success");
        telegramLink.classList.add("hidden");
      }
    });
  }

  // STAGE 2
  if (keyButton) {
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
  }

  // ENTER KEY
  if (destinationInput && destinationButton) {
    destinationInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") destinationButton.click();
    });
  }

  if (keyInput && keyButton) {
    keyInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") keyButton.click();
    });
  }

  // COUNTDOWN: APRIL 30, 2027
  const countdown = document.getElementById("countdown");
  const targetDate = new Date(2027, 3, 30, 0, 0, 0).getTime();

  function updateCountdown() {
    if (!countdown) return;

    const distance = targetDate - Date.now();

    if (distance <= 0) {
      countdown.textContent = "THE SIGNAL IS HERE.";
      return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    const elements = {
      days: document.getElementById("days"),
      hours: document.getElementById("hours"),
      minutes: document.getElementById("minutes"),
      seconds: document.getElementById("seconds")
    };

    if (!elements.days || !elements.hours ||
        !elements.minutes || !elements.seconds) return;

    elements.days.textContent = String(days).padStart(3, "0");
    elements.hours.textContent = String(hours).padStart(2, "0");
    elements.minutes.textContent = String(minutes).padStart(2, "0");
    elements.seconds.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
