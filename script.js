
// Map card IDs to local MP3 files
const songs = {
    "5EkSrwHTJVcr3ZksLseoeb": "Haseen.mp3",
    "4vTirocGypS1fid7VVqOH5": "tumjoaye.mp3"
};

// Get audio container
const playerContainer = document.getElementById("player");

// Create a reusable audio element
const audio = new Audio();
audio.controls = true;
audio.className = "audio-player";
audio.style.width = "100%";
audio.style.height = "90px";
// audio.style.position = "fixed";
// audio.style.bottom = "20px";
audio.style.backgroundColor = "black";

document.querySelector("#player").appendChild(audio);

// Hide player initially
playerContainer.style.display = "none";

// Click event on song cards
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        const songSrc = songs[id];
        alert("Playing song...");
        if (songSrc) {
            playerContainer.style.display = "block"; // Show player when clicked
            audio.src = songSrc;
            audio.play();
            console.log("Playing:", songSrc);
        } else {
            console.log("Song ID not found:", id);
        }
    });
});

// Optional: Hide when stopped
audio.addEventListener("ended", () => {
    playerContainer.style.display = "none";
});
