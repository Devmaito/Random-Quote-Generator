const quotes = [
  "Keep learning",
  "Never give up",
  "Practice makes perfect"
];

function generateQuote() {
  let index = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[index];
}
