const quotes = [
  "Believe in yourself.",
  "Keep pushing.",
  "Stay focused.",
  "You can do it!"
];

function getQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}
