// Музыка
const music = document.getElementById("music");

function toggleMusic() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

// Календарь (май 2028)
const calendar = document.getElementById("calendar");

// май 2028 начинается во вторник → сдвиг 1 (пн=0)
let startDay = 1;
let daysInMonth = 31;

for (let i = 0; i < startDay; i++) {
    let empty = document.createElement("div");
    calendar.appendChild(empty);
}

for (let day = 1; day <= daysInMonth; day++) {
    let div = document.createElement("div");
    div.classList.add("day");
    div.innerText = day;

    if (day === 20) {
        div.classList.add("heart");
    }

    calendar.appendChild(div);
}

// Форма
document.getElementById("guestForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you!");
});