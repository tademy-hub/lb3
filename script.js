const rows = document.querySelectorAll(".employee");
const button = document.getElementById("calculate");
const result = document.getElementById("result");

function getExperience(start, today) {
    const month = start.getMonth();
    const day = start.getDate();
    let year = today.getFullYear();

    const futureDate = new Date(year, month, day);

    if (today < futureDate) {
        year--;
    }

    const fullYears = year - start.getFullYear();

    const last = new Date(year, month, day);
    const next = new Date(year + 1, month, day);

    const remainder = (today - last) / (next - last);

    return fullYears + remainder;
}
function calculateAverage() {
    const today = new Date();

    let total = 0;

    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];

        const surname = row.querySelector(".surname").value.trim();
        const dateText = row.querySelector(".hiring").value;

        if (surname === "" || dateText === "") {
            result.textContent = "Заповніть рядок №" + (i + 1);
            return;
        }

        const start = new Date(dateText + "T00:00:00");

        if (start > today) {
            result.textContent = "Перевірте дату в рядку №" + (i + 1) +
                ". Дата прийому не може бути в майбутньому.";
            return;
        }

        const years = getExperience(start, today);

        total += years;
    }
    const average = Math.floor(total / rows.length);

    result.textContent = "Середній стаж у роках - " + average;
}
button.addEventListener("click", calculateAverage);