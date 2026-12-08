

let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let first = "";
let second = "";
let operator = "";

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let value = button.innerText;
        if (value == "C") {
            display.value = "";
            first = "";
            second = "";
            operator = "";
        }
        else if (value == "DEL") {
            display.value = display.value.slice(0, -1);
        }
        else if (value == "=") {
            let a = parseFloat(first);
            let b = parseFloat(second);
            let result;
            if (operator == "+")
                result = a + b;
            else if (operator == "−")
                result = a - b;
            else if (operator == "×")
                result = a * b;
            else if (operator == "÷") {
                if (b == 0) {
                    display.value = "Error";
                    return;
                }
                result = a / b;
            }
            display.value = result;
            first = result.toString();
            second = "";
            operator = "";
        }
        else if (value == "+" || value == "−" || value == "×" || value == "÷") {

            first = display.value;
            operator = value;
            display.value += value;
        }
        else {
            if (operator == "") {
                first += value;
            } else {
                second += value;
            }

            display.value += value;
        }

    });

});
