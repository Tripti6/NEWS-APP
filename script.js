const KEY_TOKEN = "1d3a0eefa97b499d8fbc4ee93eeb40b7";
const CORE_URL = "https://newsapi.org/v2/everything?q=";

// Initial Load
document.addEventListener("DOMContentLoaded", () => {
    executeApiFetch("Global headlines");
});

async function executeApiFetch(term) {
    const displayArea = document.getElementById("news-feed-engine");
    displayArea.innerHTML = `<div style="grid-column: 1/-1; text-align: center;"><h2>Fetching Latest News...</h2></div>`;

    try {
        const connection = await fetch(`${CORE_URL}${term}&apiKey=${KEY_TOKEN}`);
        const result = await connection.json();

        if (result.articles && result.articles.length > 0) {
            renderContent(result.articles);
        } else {
            displayArea.innerHTML = "<h2>No articles found for this topic.</h2>";
        }
    } catch (err) {
        displayArea.innerHTML = "<h2>Connection Error. Check console.</h2>";
        console.error("API Error:", err);
    }
}

function renderContent(dataArr) {
    const displayArea = document.getElementById("news-feed-engine");
    const blueprint = document.getElementById("news-item-blueprint");

    displayArea.innerHTML = ""; 

    dataArr.forEach((item) => {
        if (!item.urlToImage) return;

        const clone = blueprint.content.cloneNode(true);
        
        // Dynamic Mapping
        clone.querySelector(".hero-img").src = item.urlToImage;
        clone.querySelector(".title-text").textContent = item.title;
        clone.querySelector(".summary-text").textContent = item.description;
        clone.querySelector(".origin").textContent = item.source.name;
        
        const stamp = new Date(item.publishedAt).toLocaleDateString("en-GB");
        clone.querySelector(".pub-time").textContent = stamp;

        // Redirect logic
        clone.querySelector(".news-card").addEventListener("click", () => {
            window.open(item.url, "_blank");
        });

        displayArea.appendChild(clone);
    });
}

// Fixed Search Handler
const findBtn = document.getElementById("search-action-trigger");
const userInput = document.getElementById("user-search-input");

findBtn.addEventListener("click", () => {
    const val = userInput.value.trim();
    if (val) executeApiFetch(val);
});

// Category Handler
function searchTopic(query) {
    executeApiFetch(query);
}