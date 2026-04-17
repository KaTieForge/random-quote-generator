// Array of quotes
const quotes = [
  "Stay positive, work hard, make it happen.",
  "Success is not final, failure is not fatal.",
  "Believe you can and you're halfway there.",
  "Small steps every day lead to big results.",
  "Stay hungry, stay foolish.",
  "You can do hard things.",
  "Keep going, you're getting there.",
];

// Select elements
const quoteText = document.getElementById("quoteText");
const button = document.getElementById("newQuoteBtn");

// Add event listener
button.addEventListener("click", function () {
  // Generate random index
  const randomIndex = Math.floor(Math.random() * quotes.length);

  // Display random quote
  quoteText.textContent = quotes[randomIndex];
});

async function getOnlineQuote() {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    document.getElementById("quote").innerText =
      data.quote + " — " + data.author;
  } catch (error) {
    document.getElementById("quote").innerText =
      "Could not fetch quote. Try again.";
  }
}
