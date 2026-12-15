
const quotes = [
    { text: "Believe in yourself!", author: "Unknown" },
    { text: "Never give up on your dreams.", author: "Unknown" },
    { text: "Success comes from hard work.", author: "Unknown" },
    { text: "Dream big and work hard.", author: "Unknown" },
    { text: "Every day is a new beginning.", author: "Unknown" },
    { text: "Your only limit is your mind.", author: "Unknown" },
    { text: "Small steps lead to big results.", author: "Unknown" },
    { text: "Stay focused and never quit.", author: "Unknown" },
    { text: "Make today count.", author: "Unknown" },
    { text: "Work hard in silence.", author: "Unknown" },
    { text: "Learning never stops.", author: "Unknown" },
    { text: "Be stronger than your excuses.", author: "Unknown" },
    { text: "Great things take time.", author: "Unknown" },
    { text: "Keep moving forward.", author: "Unknown" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
    { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
    { text: "Do what you can, with what you have.", author: "Theodore Roosevelt" }
];

let currentQuote = quotes[0];

function newQuote() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (quotes[randomIndex] === currentQuote);

    currentQuote = quotes[randomIndex];

    document.getElementById("quote").innerText =
        currentQuote.text;

    document.getElementById("author").innerText =
        "- " + currentQuote.author;

    document.getElementById("message").innerText = "";
}

function copyQuote() {
    const text = currentQuote.text + " - " + currentQuote.author;

    navigator.clipboard.writeText(text)
        .then(() => {
            document.getElementById("message").innerText =
                "Quote copied successfully!";
        })
        .catch(() => {
            document.getElementById("message").innerText =
                "Copy failed. Please try again.";
        });
}

function shareQuote() {
    const text = currentQuote.text + " - " + currentQuote.author;

    const url = "https://wa.me/?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
}

