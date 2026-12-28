
// ===============================
// COUNTDOWN
// ===============================

const target = new Date(2027, 0, 1, 0, 0, 0);

function updateCountdown() {

    const now = new Date();
    const difference = target - now;

    if (difference <= 0) {

        document.getElementById("countTitle").textContent =
            "كل سنة وبسبوستي بخير ❤️";

        document.getElementById("countdown").style.display = "none";

        document.getElementById("year").textContent = "HAPPY 2027";

        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ===============================
// LOVE LETTER
// ===============================

const loveMessage = `بسبوستي ❤️

كل سنة وإنتِ طيبة، وكل سنة وإنتِ بخير.

يمكن السنة الجديدة مجرد رقم بيتغير في التقويم،
لكن أنا حبيت أخلي أول لحظاتها ليكي ذكرى مختلفة.

عايز أقولك إن وجودك بيضيف لحظات جميلة لأيامي،
وإن كل سنة جديدة بتكون فرصة لأمنيات وأحلام أجمل.

يارب 2027 تكون سنة مليانة فرحة ونجاح وراحة بال ليكي،
وتحققي فيها كل حاجة نفسك فيها.

أتمنى تفضلي دايمًا مبسوطة،
وتكون أيامك كلها أجمل من اللي قبلها.

دي مفاجأة صغيرة من لولي،
علشان أقولك إنك شخص مميز عندي جدًا.

كل سنة وإنتِ بسبوستي ❤️`;

const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const message = document.getElementById("message");

let opened = false;

openBtn.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    letter.style.display = "block";

    openBtn.textContent =
        "كل سنة وإنتِ طيبة يا بسبوستي ❤️";

    let index = 0;

    function typeMessage() {

        if (index < loveMessage.length) {

            message.textContent += loveMessage[index];

            index++;

            setTimeout(typeMessage, 45);

        }
    }

    typeMessage();

    for (let i = 0; i < 5; i++) {

        setTimeout(createFirework, i * 350);

    }

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ===============================
// STAR BACKGROUND
// ===============================

const starCanvas = document.getElementById("stars");
const starCtx = starCanvas.getContext("2d");

let stars = [];

function resizeStars() {

    const ratio = window.devicePixelRatio || 1;

    starCanvas.width = window.innerWidth * ratio;
    starCanvas.height = window.innerHeight * ratio;

    starCanvas.style.width = window.innerWidth + "px";
    starCanvas.style.height = window.innerHeight + "px";

    starCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

    stars = [];

    for (let i = 0; i < 140; i++) {

        stars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 1.8,
            alpha: Math.random(),
            speed: Math.random() * .015
        });

    }
}

function animateStars() {

    starCtx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    stars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha > 1 || star.alpha < .15) {
            star.speed *= -1;
        }

        starCtx.beginPath();

        starCtx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        starCtx.fillStyle =
            `rgba(220,195,255,${star.alpha})`;

        starCtx.fill();

    });

    requestAnimationFrame(animateStars);
}

resizeStars();
animateStars();


// ===============================
// FIREWORKS
// ===============================

const fireCanvas = document.getElementById("fireworks");
const fireCtx = fireCanvas.getContext("2d");

let particles = [];

function resizeFireworks() {

    const ratio = window.devicePixelRatio || 1;

    fireCanvas.width = window.innerWidth * ratio;
    fireCanvas.height = window.innerHeight * ratio;

    fireCanvas.style.width = window.innerWidth + "px";
    fireCanvas.style.height = window.innerHeight + "px";

    fireCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createFirework() {

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * .55;

    const colors = [
        "#a66cff",
        "#55c8ff",
        "#ff9ed2",
        "#ffe1a1",
        "#d6a4ff"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const count = 65;

    for (let i = 0; i < count; i++) {

        const angle = Math.PI * 2 * i / count;
        const velocity = Math.random() * 4 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity,

            alpha: 1,
            color: color,
            size: Math.random() * 2 + 1

        });

    }
}

function animateFireworks() {

    fireCtx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += .025;

        p.vx *= .99;
        p.vy *= .99;

        p.alpha -= .012;

        fireCtx.globalAlpha = Math.max(0, p.alpha);

        fireCtx.beginPath();

        fireCtx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        fireCtx.fillStyle = p.color;

        fireCtx.shadowBlur = 12;
        fireCtx.shadowColor = p.color;

        fireCtx.fill();

        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    fireCtx.globalAlpha = 1;
    fireCtx.shadowBlur = 0;

    requestAnimationFrame(animateFireworks);
}

resizeFireworks();
animateFireworks();

window.addEventListener("resize", () => {

    resizeStars();
    resizeFireworks();

});


// Random fireworks

setInterval(() => {

    if (Math.random() > .45) {
        createFirework();
    }

}, 2200);
