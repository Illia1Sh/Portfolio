document.addEventListener("DOMContentLoaded", () => {

    const btns = [
        document.getElementById("colorBtn"),
        document.getElementById("colorBtn1"),
        document.getElementById("colorBtn2")
    ];

    const isGlow = localStorage.getItem("glow") === "true";

    if (isGlow) {
        document.body.classList.add("glow-ui");
    }

    function toggleGlow() {
        document.body.classList.toggle("glow-ui");

        localStorage.setItem(
            "glow",
            document.body.classList.contains("glow-ui")
        );
    }

    btns.forEach(btn => {
        if (btn) {
            btn.addEventListener("click", toggleGlow);
        }
    });

});


const form = document.getElementById("contactForm");
if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("name");
        let email = document.getElementById("email");
        let message = document.getElementById("message");

        let nameVal = name.value.trim();
        let emailVal = email.value.trim();
        let messageVal = message.value.trim();

        // сброс ошибок
        name.classList.remove("error");
        email.classList.remove("error");
        message.classList.remove("error");

        let hasError = false;

        if (nameVal === "") {
            name.classList.add("error");
            hasError = true;
        }

        if (emailVal === "" || !emailVal.includes("@")) {
            email.classList.add("error");
            hasError = true;
        }

        if (messageVal === "") {
            message.classList.add("error");
            hasError = true;
        }

        // если есть ошибки — просто стоп
        if (hasError) return;

        // тут можно потом добавить отправку формы
        alert("Форма успішно перевірена!");;
    });
}




function scrollRow(id, direction) {
    const row = document.getElementById(id);
    const cardWidth = 350;

    row.style.transition = "transform 0.4s ease";
    row.style.transform = `translateX(${-direction * cardWidth}px)`;

    row.addEventListener("transitionend", function handler() {
        row.style.transition = "none";
        row.style.transform = "translateX(0)";

        if (direction === 1) {
            row.appendChild(row.firstElementChild);
        } else {
            row.prepend(row.lastElementChild);
        }

        row.removeEventListener("transitionend", handler);
    });
}




const themeBtn = document.getElementById("themeBtn");

// загрузка темы
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
} else {
    themeBtn.textContent = "☀️";
}

// переключение
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem("theme", isLight ? "light" : "dark");

    themeBtn.textContent = isLight ? "🌙" : "☀️";
});