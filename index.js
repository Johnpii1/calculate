const number1 = document.getElementById("nub1");
const number2 = document.getElementById("nub2");
const operator = document.getElementById("operator");
const button = document.getElementById("btn");
const result = document.getElementById("result");

button.addEventListener("click", function () {

    const nub1 = Number(number1.value);
const nub2 = Number(number2.value);
const op = operator.value;

let answer;

if (op === "+"){
    answer = nub1 + nub2;
}

else if (op === "-") {
    answer = nub1 - nub2;
}

else if (op === "*") {
    answer = nub1 * nub2;
}

else if (op === "/"){
    answer = nub1 / nub2;
}



result.textContent = answer;
result.style.color = "white";
});

