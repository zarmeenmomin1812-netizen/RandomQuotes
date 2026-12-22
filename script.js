
const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Do what you can, with what you have.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Great things are done by a series of small things.",
        author: "Vincent van Gogh"
    }
];

let previousIndex = -1;

function generateQuote() {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    document.getElementById("quote").textContent =
        '"' + quotes[randomIndex].text + '"';

    document.getElementById("author").textContent =
        "- " + quotes[randomIndex].author;
}

// Generate quote when app opens
generateQuote();

// Generate quote when button is clicked
document.getElementById("newQuote").addEventListener("click", generateQuote);
