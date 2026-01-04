/* ================= AUDIO PLAYER ================= */

const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const muteBtn = document.getElementById("mute");
const progress = document.getElementById("progress");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playlist = [
    { src: "cupid-fifty.mp3", title: "Cupid💞", artist: "FIFTY FIFTY" },
    { src: "naza-toutdonner.mp3", title: "Tout Donner🎸", artist: "Naza" },
    { src: "typah.mp3", title: "TURAN / ТУРАН", artist: "🦅🐴⛰️" },
    { src: "judas.mp3", title: "Judas", artist: "Lady gaga💃" },
    { src: "ku-lo-sa.mp3", title: "Ku lo sa👻", artist: "Oxlade - Camila Cabello" },
    { src: "golden.mp3", title: "Golden💛", artist: "Huntrix" },
    { src: "kompa-parano.mp3", title: "Parano🍓", artist: "😎" },
    { src: "afro.mp3", title: "AFROBEAT INSTRUMENTAL", artist: "😎" },
    { src: "something-going-on.mp3", title: "Something Going On", artist: "🎸 Tom Kaulitz 🎸" },
    { src: "te.mp3", title: "Te Conoci", artist: "🥶" },
    { src: "chubina.mp3", title: "Chubina", artist: "🥺" },
    { src: "volswagen.mp3", title: "Volkswagen Funk", artist: "🚗" },
    { src: "you-special.mp3", title: "You are my special", artist: "King Gnu" },
    { src: "zankyosanka.mp3", title: "🎇 Zankyosanka 🎇", artist: "Aimer" },
    { src: "goldenbrown.mp3", title: "Golden Brown 🍂", artist: "Stranglers" },
    { src: "imisong.mp3", title: "N'y Pense Plus", artist: "🥶" },
    { src: "dandel.mp3", title: "Dandelions🌸", artist: "❤️‍🩹" },
    { src: "new-jeans.mp3", title: "New Jeans", artist: "🌸🌼" },
    { src: "midu.mp3", title: "弥渡山歌 (Phonk)", artist: "🏮🐉⛩️" }
];

let currentSong = 0;

function loadSong(index) {
    audio.src = playlist[index].src;
    title.textContent = playlist[index].title;
    artist.textContent = playlist[index].artist;
}

loadSong(currentSong);

/* Play / Pause */
playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.textContent = "❚❚";
    } else {
        audio.pause();
        playPauseBtn.textContent = "▶";
    }
});

/* Next */
nextBtn.addEventListener("click", () => {
    currentSong = (currentSong + 1) % playlist.length;
    loadSong(currentSong);
    audio.play();
    playPauseBtn.textContent = "❚❚";
});

/* Previous */
prevBtn.addEventListener("click", () => {
    currentSong = (currentSong - 1 + playlist.length) % playlist.length;
    loadSong(currentSong);
    audio.play();
    playPauseBtn.textContent = "❚❚";
});

/* Mute */
muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
});

/* Progress bar */
audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";
});

/* Auto next song */
audio.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % playlist.length;
    loadSong(currentSong);
    audio.play();
});

/* ================= THEME TOGGLE (UNCHANGED) ================= */

const themeToggleBtn = document.getElementById("theme-toggle");
let isDay = true;

const cards = document.querySelectorAll(
    ".profile-card, .discord-card, .video-player"
);

themeToggleBtn.addEventListener("click", () => {
    const body = document.body;

    if (isDay) {
        body.style.backgroundImage = "url('background-pic-night.png')";
        themeToggleBtn.textContent = "☀️";

        cards.forEach(card => {
            card.style.background = "rgba(20, 20, 40, 0.5)";
            card.style.boxShadow =
                "0px 0px 20px rgba(50,50,100,0.5), inset 0px 0px 20px rgba(0,0,0,0.3), inset 0px 0px 30px rgba(50,50,80,0.4)";

            card.querySelectorAll("h2, h3, p").forEach(t => {
                t.style.color = "#f0f0f0";
            });
        });
    } else {
        body.style.backgroundImage = "url('background-pic-day.png')";
        themeToggleBtn.textContent = "🌙";

        cards.forEach(card => {
            card.style.background = "rgba(255, 192, 203, 0.37)";
            card.style.boxShadow =
                "0px 0px 20px rgba(255,192,203,0.26), inset 0px 0px 20px rgba(0,0,0,0.21), inset 0px 0px 30px rgba(255,192,203,0.26)";

            card.querySelectorAll("h2, h3").forEach(t => {
                t.style.color = "#1a1a1a";
            });

            card.querySelectorAll("p").forEach(t => {
                t.style.color = "black";
            });
        });
    }

    isDay = !isDay;
});

/* Default background */
document.body.style.backgroundImage = "url('background-pic-day.png')";
document.body.style.backgroundSize = "cover";
document.body.style.backgroundPosition = "center";
