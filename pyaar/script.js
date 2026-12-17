// PAGE NAVIGATION

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// YES BUTTON

function sayYes() {

    document.getElementById("answer").innerHTML =
        "YAYYYY! ❤️ Forever starts here! 💍✨";

    createHeartExplosion();

}


// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["♡", "♥", "💕", "💗"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    heart.style.animationDuration =
        (Math.random() * 4 + 5) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 700);


// HEART EXPLOSION

function createHeartExplosion() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

}


// MUSIC BUTTON

let musicOn = false;

function toggleMusic() {

    musicOn = !musicOn;

    const button = document.querySelector(".music-btn");

    if (musicOn) {

        button.innerHTML = "♫ ON";

    } else {

        button.innerHTML = "♫";

    }

}