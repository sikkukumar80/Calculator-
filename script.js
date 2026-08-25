/* =====================================================
   MY CALCULATOR - COMPLETE JAVASCRIPT
===================================================== */

const display = document.getElementById("display");
const previousDisplay = document.getElementById("previousDisplay");

let currentValue = "0";
let previousValue = "";
let operator = null;
let waitingForNewValue = false;

let memory = 0;
let historyData = [];

let angleMode = "RAD";


/* =====================================================
   DISPLAY
===================================================== */

function updateDisplay() {
    display.textContent = currentValue;

    /* Automatically show the latest/right side of long number */
    const box = document.querySelector(".display-box");

    if (box) {
        setTimeout(() => {
            box.scrollLeft = box.scrollWidth;
        }, 0);
    }
}


/* =====================================================
   NUMBER
===================================================== */

function enterNumber(number) {

    if (
        currentValue === "Error" ||
        waitingForNewValue
    ) {
        currentValue = number;
        waitingForNewValue = false;
    }

    else if (currentValue === "0") {
        currentValue = number;
    }

    else {
        currentValue += number;
    }

    updateDisplay();
}


/* =====================================================
   DECIMAL
===================================================== */

function enterDecimal() {

    if (waitingForNewValue) {

        currentValue = "0.";
        waitingForNewValue = false;

    }

    else if (!currentValue.includes(".")) {

        currentValue += ".";

    }

    updateDisplay();
}


/* =====================================================
   OPERATOR
===================================================== */

function chooseOperator(nextOperator) {

    if (currentValue === "Error") {
        return;
    }

    if (
        operator !== null &&
        !waitingForNewValue
    ) {
        calculate();
    }

    previousValue = currentValue;

    operator = nextOperator;

    waitingForNewValue = true;

    previousDisplay.textContent =
        formatNumber(previousValue) +
        " " +
        operatorSymbol(nextOperator);
}


/* =====================================================
   OPERATOR SYMBOL
===================================================== */

function operatorSymbol(op) {

    if (op === "*") return "×";
    if (op === "/") return "÷";
    if (op === "-") return "−";

    return op;
}


/* =====================================================
   CALCULATE
===================================================== */

function calculate() {

    if (
        operator === null ||
        previousValue === ""
    ) {
        return;
    }

    const first =
        parseFloat(previousValue);

    const second =
        parseFloat(currentValue);

    let result;


    switch (operator) {

        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":

            if (second === 0) {

                currentValue = "Error";

                previousValue = "";
                operator = null;

                updateDisplay();

                return;
            }

            result = first / second;
            break;

        default:
            return;
    }


    result = cleanNumber(result);


    const calculation =
        formatNumber(first) +
        " " +
        operatorSymbol(operator) +
        " " +
        formatNumber(second) +
        " = " +
        formatNumber(result);


    addHistory(calculation);


    previousDisplay.textContent =
        formatNumber(first) +
        " " +
        operatorSymbol(operator) +
        " " +
        formatNumber(second);


    currentValue = String(result);

    previousValue = "";
    operator = null;

    waitingForNewValue = true;

    updateDisplay();
}


/* =====================================================
   CLEAR
===================================================== */

function clearCalculator() {

    currentValue = "0";
    previousValue = "";
    operator = null;

    waitingForNewValue = false;

    previousDisplay.textContent = "";

    updateDisplay();
}


/* =====================================================
   DELETE
===================================================== */

function deleteLast() {

    if (waitingForNewValue) {
        return;
    }

    if (
        currentValue === "Error" ||
        currentValue.length <= 1
    ) {
        currentValue = "0";
    }

    else {
        currentValue =
            currentValue.slice(0, -1);
    }

    updateDisplay();
}


/* =====================================================
   PERCENT
===================================================== */

function percentage() {

    const value =
        parseFloat(currentValue);

    if (isNaN(value)) {
        return;
    }

    currentValue =
        String(value / 100);

    updateDisplay();
}


/* =====================================================
   SIGN
===================================================== */

function changeSign() {

    const value =
        parseFloat(currentValue);

    if (isNaN(value)) {
        return;
    }

    currentValue =
        String(value * -1);

    updateDisplay();
}


/* =====================================================
   CLEAN NUMBER
===================================================== */

function cleanNumber(number) {

    if (!Number.isFinite(number)) {
        return "Error";
    }

    return Number(
        Number(number).toPrecision(12)
    );
}


/* =====================================================
   FORMAT NUMBER
===================================================== */

function formatNumber(number) {

    const value = Number(number);

    if (!Number.isFinite(value)) {
        return "Error";
    }

    return value.toLocaleString(
        "en-US",
        {
            maximumFractionDigits: 10
        }
    );
}


/* =====================================================
   HISTORY
===================================================== */

try {

    historyData =
        JSON.parse(
            localStorage.getItem(
                "calculatorHistory"
            )
        ) || [];

}
catch {

    historyData = [];

}


function addHistory(text) {

    historyData.unshift(text);

    if (historyData.length > 50) {
        historyData.pop();
    }

    localStorage.setItem(
        "calculatorHistory",
        JSON.stringify(historyData)
    );

    displayHistory();
}


function displayHistory() {

    const historyList =
        document.getElementById(
            "historyList"
        );

    if (!historyList) {
        return;
    }

    historyList.innerHTML = "";


    if (historyData.length === 0) {

        const empty =
            document.createElement("p");

        empty.className =
            "empty-history";

        empty.textContent =
            "No calculation yet";

        historyList.appendChild(empty);

        return;
    }


    historyData.forEach(item => {

        const div =
            document.createElement("div");

        div.className =
            "history-item";

        div.textContent = item;

        historyList.appendChild(div);

    });
}


/* =====================================================
   CLEAR HISTORY
===================================================== */

const clearHistoryButton =
    document.getElementById(
        "clearHistory"
    );


if (clearHistoryButton) {

    clearHistoryButton.addEventListener(
        "click",
        () => {

            historyData = [];

            localStorage.removeItem(
                "calculatorHistory"
            );

            displayHistory();

        }
    );

}


/* =====================================================
   SCIENTIFIC CALCULATIONS
===================================================== */

function scientificCalculate(action) {

    const value =
        parseFloat(currentValue);

    if (isNaN(value)) {
        return;
    }


    switch (action) {

        case "square":

            currentValue =
                String(
                    cleanNumber(
                        value * value
                    )
                );

            break;


        case "cube":

            currentValue =
                String(
                    cleanNumber(
                        value *
                        value *
                        value
                    )
                );

            break;


        case "sqrt":

            if (value < 0) {
                currentValue = "Error";
            }
            else {
                currentValue =
                    String(
                        cleanNumber(
                            Math.sqrt(value)
                        )
                    );
            }

            break;


        case "reciprocal":

            if (value === 0) {
                currentValue = "Error";
            }
            else {
                currentValue =
                    String(
                        cleanNumber(
                            1 / value
                        )
                    );
            }

            break;


        case "factorial":

            if (
                value < 0 ||
                value > 170 ||
                !Number.isInteger(value)
            ) {
                currentValue = "Error";
                break;
            }

            let factorial = 1;

            for (
                let i = 2;
                i <= value;
                i++
            ) {
                factorial *= i;
            }

            currentValue =
                String(factorial);

            break;


        case "log":

            if (value <= 0) {
                currentValue = "Error";
            }
            else {
                currentValue =
                    String(
                        cleanNumber(
                            Math.log10(value)
                        )
                    );
            }

            break;


        case "ln":

            if (value <= 0) {
                currentValue = "Error";
            }
            else {
                currentValue =
                    String(
                        cleanNumber(
                            Math.log(value)
                        )
                    );
            }

            break;


        case "sin":

            currentValue =
                String(
                    cleanNumber(
                        Math.sin(
                            toRadians(value)
                        )
                    )
                );

            break;


        case "cos":

            currentValue =
                String(
                    cleanNumber(
                        Math.cos(
                            toRadians(value)
                        )
                    )
                );

            break;


        case "tan":

            currentValue =
                String(
                    cleanNumber(
                        Math.tan(
                            toRadians(value)
                        )
                    )
                );

            break;


        case "sinh":

            currentValue =
                String(
                    cleanNumber(
                        Math.sinh(value)
                    )
                );

            break;


        case "cosh":

            currentValue =
                String(
                    cleanNumber(
                        Math.cosh(value)
                    )
                );

            break;


        case "tanh":

            currentValue =
                String(
                    cleanNumber(
                        Math.tanh(value)
                    )
                );

            break;


        case "exp":

            currentValue =
                String(
                    cleanNumber(
                        Math.exp(value)
                    )
                );

            break;


        case "power10":

            currentValue =
                String(
                    cleanNumber(
                        Math.pow(10, value)
                    )
                );

            break;


        case "pi":

            currentValue =
                String(Math.PI);

            break;


        case "random":

            currentValue =
                String(Math.random());

            break;


        case "sign":

            currentValue =
                String(value * -1);

            break;

    }


    updateScientificDisplay();
}


/* =====================================================
   ANGLE
===================================================== */

function toRadians(value) {

    if (angleMode === "DEG") {

        return value * Math.PI / 180;

    }

    return value;
}


/* =====================================================
   SCIENTIFIC DISPLAY
===================================================== */

function updateScientificDisplay() {

    const scientificResult =
        document.getElementById(
            "scientificResult"
        );

    if (scientificResult) {

        scientificResult.textContent =
            currentValue;

        setTimeout(() => {

            const parent =
                scientificResult.parentElement;

            if (parent) {
                parent.scrollLeft =
                    parent.scrollWidth;
            }

        }, 0);
    }
}


/* =====================================================
   SCIENTIFIC SCREEN
===================================================== */

const scientificScreen =
    document.getElementById(
        "scientificScreen"
    );


/* =====================================================
   SCIENTIFIC BUTTON EVENTS
===================================================== */

document
    .querySelectorAll(
        "[data-scientific]"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const action =
                    button.dataset.scientific;

                const value =
                    button.dataset.value;


                /* NUMBER */

                if (
                    action === "number"
                ) {

                    enterNumber(value);

                    updateScientificDisplay();

                    return;
                }


                /* DECIMAL */

                if (
                    action === "decimal"
                ) {

                    enterDecimal();

                    updateScientificDisplay();

                    return;
                }


                /* BASIC OPERATORS */

                if (
                    action === "add"
                ) {

                    chooseOperator("+");

                    updateScientificDisplay();

                    return;
                }


                if (
                    action === "subtract"
                ) {

                    chooseOperator("-");

                    updateScientificDisplay();

                    return;
                }


                if (
                    action === "multiply"
                ) {

                    chooseOperator("*");

                    updateScientificDisplay();

                    return;
                }


                if (
                    action === "divide"
                ) {

                    chooseOperator("/");

                    updateScientificDisplay();

                    return;
                }


                /* EQUAL */

                if (
                    action === "equals"
                ) {

                    calculate();

                    updateScientificDisplay();

                    return;
                }


                /* CLEAR */

                if (
                    action === "clear"
                ) {

                    clearCalculator();

                    updateScientificDisplay();

                    return;
                }


                /* DELETE */

                if (
                    action === "delete"
                ) {

                    deleteLast();

                    updateScientificDisplay();

                    return;
                }


                /* PERCENT */

                if (
                    action === "percent"
                ) {

                    percentage();

                    updateScientificDisplay();

                    return;
                }


                /* SCIENTIFIC */

                scientificCalculate(action);


                /* RAD / DEG */

                if (action === "rad") {

                    angleMode =
                        angleMode === "RAD"
                            ? "DEG"
                            : "RAD";

                    button.textContent =
                        angleMode;

                }


            }
        );

    });


/* =====================================================
   MEMORY BUTTONS
===================================================== */

document
    .querySelectorAll(
        "[data-action='mc']"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {
                memory = 0;
            }
        );

    });


document
    .querySelectorAll(
        "[data-action='mplus']"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const value =
                    parseFloat(currentValue);

                if (!isNaN(value)) {
                    memory += value;
                }

            }
        );

    });


document
    .querySelectorAll(
        "[data-action='mminus']"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const value =
                    parseFloat(currentValue);

                if (!isNaN(value)) {
                    memory -= value;
                }

            }
        );

    });


document
    .querySelectorAll(
        "[data-action='mr']"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                currentValue =
                    String(memory);

                updateDisplay();

                updateScientificDisplay();

            }
        );

    });


/* =====================================================
   BASIC BUTTON EVENTS
===================================================== */

document
    .querySelectorAll(
        ".basic-buttons button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const value =
                    button.dataset.value;

                const action =
                    button.dataset.action;


                if (value !== undefined) {

                    if (value === ".") {
                        enterDecimal();
                    }

                    else if (
                        value === "+" ||
                        value === "-" ||
                        value === "*" ||
                        value === "/"
                    ) {
                        chooseOperator(value);
                    }

                    else {
                        enterNumber(value);
                    }

                    return;
                }


                if (action === "clear") {
                    clearCalculator();
                }

                else if (action === "delete") {
                    deleteLast();
                }

                else if (action ===
"percent") {
                    percentage();
                }

                else if (action === "calculate") {
                    calculate();
                }

            }
        );

    });


/* =====================================================
   THEME
===================================================== */

const themeButton =
    document.getElementById(
        "themeBtn"
    );


if (themeButton) {

    themeButton.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light"
            );

        }
    );

}


/* =====================================================
   INITIALIZE
===================================================== */

updateDisplay();

displayHistory();