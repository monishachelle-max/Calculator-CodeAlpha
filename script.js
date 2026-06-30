// ===========================
// ELEMENTS
// ===========================

const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

clearHistoryBtn.addEventListener("click", () => {

    historyList.innerHTML = "<li>No Calculations</li>";

});
const themeBtn = document.getElementById("themeBtn");

function isStatusMessage(value) {

    return value === "Error" || value === "Can't divide by zero";

}


// ===========================
// APPEND VALUE
// ===========================

function appendValue(value) {

    if (isStatusMessage(display.value)) {
        display.value = "";
    }

    display.value += value;
}

// ===========================
// CLEAR
// ===========================

function clearDisplay() {

    display.value = "";

}

// ===========================
// DELETE
// ===========================

function deleteLast() {

    if (isStatusMessage(display.value)) {
        display.value = "";
        return;
    }

    display.value = display.value.slice(0, -1);

}

// ===========================
// CALCULATE
// ===========================

function calculate() {

    if (display.value === "") return;

    try {

        const expression = display.value;

        // Restrict eval to arithmetic characters only.
        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            display.value = "Error";
            return;
        }

        const result = eval(expression);

        if (!Number.isFinite(result)) {

            display.value = "Can't divide by zero";

            return;

        }

        const cleanResult = Number.isInteger(result)
            ? result
            : Number(result.toFixed(10));

        addHistory(expression, cleanResult);

        display.value = cleanResult;

    }

    catch {

        display.value = "Error";

    }

}

// ===========================
// HISTORY
// ===========================

function addHistory(exp, result) {

    if (historyList.children.length === 1 &&
        historyList.children[0].innerText === "No Calculations") {

        historyList.innerHTML = "";

    }

    const li = document.createElement("li");
    const text = document.createElement("span");
    const value = document.createElement("strong");

    text.textContent = `${exp} =`;
    value.textContent = result;

    li.append(text, value);

    historyList.prepend(li);

}

// ===========================
// KEYBOARD SUPPORT
// ===========================

document.addEventListener("keydown", function (e) {

    const key = e.key;

    if (!isNaN(key)) {

        appendValue(key);

    }

    else if (["+", "-", "*", "/", "%", "."].includes(key)) {

        appendValue(key);

    }

    else if (key === "Enter") {

        e.preventDefault();

        calculate();

    }

    else if (key === "Backspace") {

        deleteLast();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

});

// ===========================
// THEME
// ===========================

let dark = true;

themeBtn.addEventListener("click", () => {

    if (dark) {

        document.body.style.background = "#f4f4f4";

        document.querySelector(".calculator").style.background =
            "rgba(255,255,255,.8)";

        display.style.background = "#ffffff";

        display.style.color = "#000";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

    else {

        document.body.style.background = "#060606";

        document.querySelector(".calculator").style.background =
            "rgba(255,255,255,.05)";

        display.style.background = "#111";

        display.style.color = "#fff";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

    dark = !dark;

});

// ===========================
// STARTUP
// ===========================

display.value = "";