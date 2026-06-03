const hoverPopup = document.getElementById("hoverPopup");

let games = [];

/* load games from game_names.json */
async function loadGames() {
    try {
        const response = await fetch("game_names.json");

        if (!response.ok) {
            throw new Error(`Failed to load game_names.json (${response.status})`);
        }

        games = await response.json();

        console.log("Loaded games:", games);

        renderGames();
    } catch (err) {
        console.error("Error loading games:", err);
    }
}

/* smooth hover tracking */
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animatePopup() {
    if (hoverPopup) {
        hoverPopup.style.left = (mouseX + 10) + "px";
        hoverPopup.style.top = (mouseY + 10) + "px";
    }
    requestAnimationFrame(animatePopup);
}
animatePopup();

/* render all games */
function renderGames() {
    const grid = document.getElementById("grid");

    if (!grid) {
        console.error("Could not find element with id='grid'");
        return;
    }

    grid.innerHTML = "";

    games.forEach((gameName, i) => {
        const div = document.createElement("div");
        div.className = "game";
        div.style.animationDelay = (i * 0.03) + "s";

        div.innerHTML = `
            <img src="thumbnails/${gameName}.jpg" alt="${gameName}">
            <div class="fallback-text">${gameName}</div>
        `;

        const img = div.querySelector("img");
        const fallback = div.querySelector(".fallback-text");

        img.onerror = () => {
            img.style.display = "none";
            fallback.style.display = "block";
        };

        div.addEventListener("mouseenter", () => {
            if (!hoverPopup) return;

            hoverPopup.textContent = gameName;
            hoverPopup.style.opacity = "1";
            hoverPopup.style.transform = "translateY(0)";
        });

        div.addEventListener("mouseleave", () => {
            if (!hoverPopup) return;

            hoverPopup.style.opacity = "0";
            hoverPopup.style.transform = "translateY(5px)";
        });

        div.addEventListener("click", () => {
            const path = `games/${gameName}.html`;

            fetch(path, { method: "HEAD" })
                .then((response) => {
                    if (response.ok) {
                        window.open(path, "_blank");
                    } else {
                        showError();
                    }
                })
                .catch(() => {
                    showError();
                });
        });

        grid.appendChild(div);
    });
}

/* search filter */
function filterGames() {
    const search = document.getElementById("search");

    if (!search) return;

    const value = search.value.toLowerCase();

    document.querySelectorAll(".game").forEach((item) => {
        const fallback = item.querySelector(".fallback-text");

        if (!fallback) return;

        const name = fallback.textContent.toLowerCase();

        item.classList.toggle("hidden", !name.includes(value));
    });
}

/* show missing game popup */
function showError() {
    const el = document.getElementById("errorScreen");

    if (!el) return;

    el.style.display = "flex";
    el.style.opacity = "0";

    setTimeout(() => {
        el.style.opacity = "1";
    }, 10);
}

/* error button */
const errorButton = document.getElementById("errorButton");

if (errorButton) {
    errorButton.onclick = () => {
        const el = document.getElementById("errorScreen");

        if (!el) return;

        el.style.opacity = "0";

        setTimeout(() => {
            el.style.display = "none";
        }, 300);
    };
}

/* agreement button */
const agreeButton = document.getElementById("agreeButton");

if (agreeButton) {
    agreeButton.onclick = () => {
        const el = document.getElementById("agreementScreen");

        if (!el) return;

        el.style.opacity = "0";

        setTimeout(() => {
            el.style.display = "none";
        }, 400);
    };
}

/* start loading games */
loadGames();