let display = document.querySelector(".display");
let input_string = "";
let no_of_operator = 0;
let on_flag = 0;


let all_btns = document.querySelectorAll(".btn");
for (let btn of all_btns) {
    btn.addEventListener("click", function clicked_btn(event) {
        btn.classList.add("btn_press");
        setTimeout(() => { btn.classList.remove("btn_press") }, 250);
        cheq_btn(event.target);
    })
};

function cheq_btn(btn) {

    if (btn.innerText == "on") {
        display.classList.add("display_flash");
        display.innerText = "|";
        on_flag = 1;
    }
    if (btn.innerText == "off") {
        display.classList.remove("display_flash");
        input_string = "";
        display.innerText = input_string;
        no_of_operator = 0;
        on_flag = 0;
    }
    if (btn.innerText == "delete") {
        input_string = input_string.slice(0, (input_string.length - 1));
        display.innerText = input_string;
    }
    if ((btn.innerText != "on" && btn.innerText != "off" && btn.innerText != "enter" && btn.innerText != "delete") && on_flag == 1) {

        if ((btn.innerText == "+" || btn.innerText == "-" || btn.innerText == "*" || btn.innerText == "/" || btn.innerText == "^") && no_of_operator != 0) {

            input_string = calculate(input_string);
            input_string = input_string + btn.innerText;
            display.innerText = input_string;
        }

        if ((btn.innerText == "+" || btn.innerText == "-" || btn.innerText == "*" || btn.innerText == "/" || btn.innerText == "^") && no_of_operator == 0) {

            input_string = input_string + btn.innerText;
            display.innerText = input_string;
            no_of_operator++;
        }


        if (btn.innerText != "+" && btn.innerText != "-" && btn.innerText != "*" && btn.innerText != "/" && btn.innerText != "^") {
            input_string = input_string + btn.innerText;
            display.innerText = input_string;
        }

    }
    if (btn.innerText == "enter" && (on_flag == 1)) {
        input_string = calculate(input_string);
        display.innerText = input_string;
    }
}

function calculate(input_string) {

    let num1_string = "", num2_string = "", operator, operator_index = 0;
    let num1, num2, ans;


    for (let i = 0; input_string[i] != "+" && input_string[i] != "-" && input_string[i] != "*" && input_string[i] != "/" && input_string[i] != "^"; i++) {
        num1_string = num1_string + input_string[i];
        operator_index++;
    }
    operator = input_string[operator_index];
    for (let i = operator_index + 1; i < input_string.length; i++) {
        num2_string = num2_string + input_string[i];
    }


    num1 = parseFloat(num1_string);
    console.log(num1);
    num2 = parseFloat(num2_string);
    console.log(num2);
    if (operator == "+") {
        ans = num1 + num2;
        return ans;
    }
    if (operator == "-") {
        ans = num1 - num2;
        return ans;
    }
    if (operator == "*") {
        ans = num1 * num2;
        return ans;
    }
    if (operator == "/") {
        ans = num1 / num2;
        return ans;
    }
    if (operator == "^") {
        ans = num1 ** num2;
        return ans;
    }
}




