const TELEGRAM = "https://t.me/+-JhKQrM4AEAyNzNi";
const EXPECTED_STAGE1 = "https://t.me/+-JhKQrM4AEAyNzNi";
const STAGE2_KEY = "CICADA";
const STAGE2_PLAINTEXT = "THE SIGNAL WAS NEVER A VOICE. IT WAS A PATTERN LEFT IN THE DARK. FOUR MARKS POINT TO THE DATE. THE LAST DOOR OPENS WHEN YOU READ THE ABSENCE, NOT THE MESSAGE. REMEMBER: 04.30.27.";

const $ = (id) => document.getElementById(id);
function normalizeAddress(value) {
  return value.trim().replace(/\s+/g, "").replace(/\/+$/, "");
}
$("stage1submit").addEventListener("click", () => {
  const answer = normalizeAddress($("stage1answer").value);
  if (answer === EXPECTED_STAGE1) {
    $("stage1feedback").textContent = "";
    $("stage1success").classList.remove("hidden");
    $("telegramLink").href = TELEGRAM;
  } else {
    $("stage1feedback").textContent = "ADDRESS REJECTED. CHECK THE DIRECTION OF EACH MOVEMENT.";
  }
});
$("stage1answer").addEventListener("keydown", e => { if(e.key === "Enter") $("stage1submit").click(); });

$("stage2submit").addEventListener("click", () => {
  const key = $("stage2answer").value.trim().toUpperCase();
  if (key === STAGE2_KEY) {
    $("stage2feedback").textContent = "";
    $("stage-two").classList.add("unsealed");
    $("lockmark").textContent = "◉";
    $("finalReveal").classList.remove("hidden");
    $("plaintext").textContent = STAGE2_PLAINTEXT;
  } else {
    $("stage2feedback").textContent = "THE ARCHIVE DOES NOT RECOGNIZE THAT NAME.";
  }
});
$("stage2answer").addEventListener("keydown", e => { if(e.key === "Enter") $("stage2submit").click(); });
