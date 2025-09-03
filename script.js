class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
        this.scientificMode = false;
        this.equalsPressCount = 0;
        this.funFacts = [
            "Why was the math book sad? Because it had too many problems!",
            "What do you call a number that can’t stay in one place? A roamin’ numeral!",
            "Why do calculators make great friends? You can always count on them!",
            "Did you hear about the mathematician who was afraid of negative numbers? He would stop at nothing to avoid them.",
            "Why was the equal sign so humble? Because he knew he wasn\\\\'t greater than or less than anyone."
        ];
        this.emojiFeedbackElement = document.getElementById("emoji-feedback");
        this.buttonClickSound = document.getElementById("button-click-sound");
    }

    clear() {
        this.currentOperand = "";
        this.previousOperand = "";
        this.operation = undefined;
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    appendNumber(number) {
        if (number === "." && this.currentOperand.includes(".")) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    chooseOperation(operation) {
        if (this.currentOperand === "") return;
        if (this.previousOperand !== "") {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = "";
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case ":":
                computation = prev / current;
                break;
            case "*":
                computation = prev * current;
                break;
            case "+":
                computation = prev + current;
                break;
            case "-":
                computation = prev - current;
                break;
            case "xʸ": // Power
                computation = Math.pow(prev, current);
                break;
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = "";

        this.equalsPressCount++;
        if (this.equalsPressCount % 5 === 0) {
            this.displayFunFact();
        }
        this.showEmoji("👍"); // Show success emoji
    }

    sqrt() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        if (current < 0) {
            this.currentOperand = "Error";
            this.showEmoji("👎"); // Show error emoji
            return;
        }
        this.currentOperand = Math.sqrt(current);
    }

    percentage() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = current / 100;
    }

    toggleSign() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = current * -1;
    }

    sin() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = Math.sin(current * Math.PI / 180); // Convert degrees to radians
    }

    cos() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = Math.cos(current * Math.PI / 180); // Convert degrees to radians
    }

    tan() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = Math.tan(current * Math.PI / 180); // Convert degrees to radians
    }

    log10() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) {
            this.currentOperand = "Error";
            this.showEmoji("👎"); // Show error emoji
            return;
        }
        this.currentOperand = Math.log10(current);
    }

    ln() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) {
            this.currentOperand = "Error";
            this.showEmoji("👎"); // Show error emoji
            return;
        }
        this.currentOperand = Math.log(current);
    }

    factorial() {
        const current = parseInt(this.currentOperand);
        if (isNaN(current) || current < 0 || !Number.isInteger(current)) {
            this.currentOperand = "Error";
            this.showEmoji("👎"); // Show error emoji
            return;
        }
        let result = 1;
        for (let i = 2; i <= current; i++) {
            result *= i;
        }
        this.currentOperand = result;
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split(".")[0]);
        const decimalDigits = stringNumber.split(".")[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = "";
        } else {
            integerDisplay = integerDigits.toLocaleString("en", { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = "";
        }
    }

    toggleScientificMode() {
        this.scientificMode = !this.scientificMode;
        const scientificButtons = document.querySelectorAll(".scientific-btn");
        scientificButtons.forEach(button => {
            button.classList.toggle("visible");
        });
    }

    toggleTheme() {
        document.body.classList.toggle("light-theme");
    }

    displayFunFact() {
        const randomIndex = Math.floor(Math.random() * this.funFacts.length);
        alert("Fun Fact! " + this.funFacts[randomIndex]);
    }

    showEmoji(emoji) {
        this.emojiFeedbackElement.innerText = emoji;
        this.emojiFeedbackElement.classList.add("show");
        setTimeout(() => {
            this.emojiFeedbackElement.classList.remove("show");
        }, 1000);
    }

    playSound() {
        if (this.buttonClickSound) {
            this.buttonClickSound.currentTime = 0; // Rewind to the start
            this.buttonClickSound.play();
        }
    }
}

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-equals]");
const deleteButton = document.querySelector("[data-delete]");
const allClearButton = document.querySelector("[data-all-clear]");
const functionButtons = document.querySelectorAll("[data-function]");
const toggleScientificButton = document.querySelector("[data-toggle-scientific]");
const themeToggleButton = document.querySelector("[data-theme-toggle]");
const previousOperandTextElement = document.querySelector("[data-previous-operand]");
const currentOperandTextElement = document.querySelector("[data-current-operand]");

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// Add event listener for all buttons to trigger animation and sound
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.add("clicked");
        setTimeout(() => {
            button.classList.remove("clicked");
        }, 300); // Match this duration with the CSS animation duration
        calculator.playSound();
    });
});

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

operationButtons.forEach(button => {
    button.addEventListener("click", () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

equalsButton.addEventListener("click", button => {
    calculator.compute();
    calculator.updateDisplay();
});

allClearButton.addEventListener("click", button => {
    calculator.clear();
    calculator.updateDisplay();
});

deleteButton.addEventListener("click", button => {
    calculator.delete();
    calculator.updateDisplay();
});

functionButtons.forEach(button => {
    button.addEventListener("click", () => {
        const func = button.dataset.function;
        if (calculator[func]) {
            calculator[func]();
            calculator.updateDisplay();
        }
    });
});

toggleScientificButton.addEventListener("click", () => {
    calculator.toggleScientificMode();
    calculator.updateDisplay();
});

themeToggleButton.addEventListener("click", () => {
    calculator.toggleTheme();
});

// Keyboard support
document.addEventListener("keydown", e => {
    if (e.key >= "0" && e.key <= "9" || e.key === ".") {
        calculator.appendNumber(e.key);
        calculator.updateDisplay();
    }
    if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
        calculator.chooseOperation(e.key === "/" ? ":" : e.key);
        calculator.updateDisplay();
    }
    if (e.key === "Enter" || e.key === "=") {
        calculator.compute();
        calculator.updateDisplay();
    }
    if (e.key === "Backspace") {
        calculator.delete();
        calculator.updateDisplay();
    }
    if (e.key === "Escape") {
        calculator.clear();
        calculator.updateDisplay();
    }
});


