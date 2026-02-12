const container = document.getElementById("results");

async function loadGifs(query) {
    try {
        // send api request with query
        const response = await fetch(`/api/get?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error("Network response was not ok");

        const gifs = await response.json();
        container.innerHTML = "";

        // display
        gifs.forEach(url => {
            const img = document.createElement("img");
            img.style.display = "inline-block";
            img.src = url;
            img.width = 200;
            img.addEventListener("click", async () => {
                navigator.clipboard.writeText(url);
            });
            container.appendChild(img);
        });
    } catch (error) {
        console.error("Error fetching GIFs:", error);
    }
}

const form = document.getElementById("search");
const input = document.getElementById("text");

// on submit
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = document.getElementById("text").value.trim();

    try {
        loadGifs(query);
    } catch (err) {
        console.error(err);
    }
});