const expectedAddress = "https://t.me/+-JhKQrM4AEAyNzNi";

const destinationInput = document.getElementById("destination");
const destinationFeedback = document.getElementById("destination-feedback");
const telegramOne = document.getElementById("telegram-one");

document.getElementById("check-destination").addEventListener("click", () => {
  const value = destinationInput.value.trim().replace(/\/$/, "");
  const expected = expectedAddress.replace(/\/$/, "");
  if (value === expected) {
    destinationFeedback.textContent = "TRACE CONFIRMED. CHANNEL FOUND.";
    telegramOne.classList.remove("hidden");
  } else {
    destinationFeedback.textContent = "NO MATCH. THE TRACE IS STILL BROKEN.";
    telegramOne.classList.add("hidden");
  }
});

const keyInput = document.getElementById("key");
const keyFeedback = document.getElementById("key-feedback");
const decodedMessage = document.getElementById("decoded-message");
const nextStage = document.getElementById("next-stage");

function decryptVigenere(cipher, key) {
  let index = 0;
  return cipher.replace(/[A-Z]/g, (char) => {
    const shift = key.charCodeAt(index % key.length) - 65;
    index++;
    return String.fromCharCode(((char.charCodeAt(0) - 65 - shift + 26) % 26) + 65);
  });
}

document.getElementById("check-key").addEventListener("click", () => {
  const key = keyInput.value.trim().toUpperCase();
  if (key === "CICADA") {
    keyFeedback.textContent = "DECRYPTION COMPLETE. SECONDARY CHANNEL DETECTED.";
    decodedMessage.classList.remove("hidden");
    nextStage.classList.remove("hidden");
  } else {
    keyFeedback.textContent = "KEY REJECTED. THE PATTERN DOES NOT MATCH.";
    decodedMessage.classList.add("hidden");
    nextStage.classList.add("hidden");
  }
});

[keyInput, destinationInput].forEach((input) => {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const button = input.id === "key" ? document.getElementById("check-key") : document.getElementById("check-destination");
      button.click();
    }
  });
});
