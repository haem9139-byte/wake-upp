// นาฬิกา

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock);

updateClock();


// ปุ่มตื่นแล้ว

function wakeUp() {

    const message = document.getElementById("wakeMessage");

    message.style.display = "block";

    // เปลี่ยนข้อความปุ่ม
    document.querySelector("button").textContent =
        "💙 Tuen lw krub";

    // สร้างหัวใจ
    createHearts();
}


// หัวใจลอย

function createHearts() {

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💙";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            15 + Math.random() * 25 + "px";

        heart.style.animation =
            `heartFloat ${3 + Math.random() * 3}s linear forwards`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }
}


// เพิ่ม animation หัวใจ

const style = document.createElement("style");

style.innerHTML = `
@keyframes heartFloat {

    from {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }

    to {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }

}
`;

document.head.appendChild(style);