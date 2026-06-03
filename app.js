const hoverPopup = document.getElementById("hoverPopup");

/* smooth hover tracking */
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animatePopup() {
    hoverPopup.style.left = (mouseX + 10) + "px";
    hoverPopup.style.top = (mouseY + 10) + "px";
    requestAnimationFrame(animatePopup);
}
animatePopup();

/* render all games */
renderGames();

function renderGames() {
    const grid = document.getElementById("grid");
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

        /* thumbnail fallback */
        img.onerror = () => {
            img.style.display = "none";
            fallback.style.display = "block";
        };

        /* hover popup */
        div.addEventListener("mouseenter", () => {
            hoverPopup.textContent = gameName;
            hoverPopup.style.opacity = "1";
            hoverPopup.style.transform = "translateY(0)";
        });

        div.addEventListener("mouseleave", () => {
            hoverPopup.style.opacity = "0";
            hoverPopup.style.transform = "translateY(5px)";
        });

        /* open game or show error popup */
        div.addEventListener("click", () => {
            const path = "games/" + gameName + ".html";

            /*
              Load the game in a hidden iframe first.
              If the page title contains "404" or "Not Found",
              show the custom error popup.
              Otherwise open the game normally.
            */
            const iframe = document.createElement("iframe");
            iframe.style.display = "none";
            iframe.src = path;
            document.body.appendChild(iframe);

            let finished = false;

            iframe.onload = () => {
                if (finished) return;
                finished = true;

                let isMissing = false;

                try {
                    const title = iframe.contentDocument.title.toLowerCase();

                    if (
                        title.includes("404") ||
                        title.includes("not found")
                    ) {
                        isMissing = true;
                    }
                } catch (e) {
                    /* If title cannot be read, assume it loaded correctly */
                }

                document.body.removeChild(iframe);

                if (isMissing) {
                    showError();
                } else {
                    window.open(path, "_blank");
                }
            };

            /* If nothing happens within 1 second, assume missing */
            setTimeout(() => {
                if (finished) return;
                finished = true;

                if (document.body.contains(iframe)) {
                    document.body.removeChild(iframe);
                }

                showError();
            }, 1000);
        });

        grid.appendChild(div);
    });
}

/* search filter */
function filterGames() {
    const value = document
        .getElementById("search")
        .value
        .toLowerCase();

    document.querySelectorAll(".game").forEach((item) => {
        const name = item.querySelector("img").alt.toLowerCase();
        item.classList.toggle("hidden", !name.includes(value));
    });
}

/* show missing game popup */
function showError() {
    const el = document.getElementById("errorScreen");
    el.style.display = "flex";
    el.style.opacity = "0";

    setTimeout(() => {
        el.style.opacity = "1";
    }, 10);
}

/* close error popup */
document.getElementById("errorButton").onclick = () => {
    const el = document.getElementById("errorScreen");
    el.style.opacity = "0";

    setTimeout(() => {
        el.style.display = "none";
    }, 300);
};

/* close agreement popup */
document.getElementById("agreeButton").onclick = () => {
    const el = document.getElementById("agreementScreen");
    el.style.opacity = "0";

    setTimeout(() => {
        el.style.display = "none";
    }, 400);
};