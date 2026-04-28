let operation;
let numberO;
let numberT;

function arimeticOperation(numberOne, numberTwo, op) {
    switch (op) {
        case "suma":
            let suma = numberOne + numberTwo;
            document.getElementById("result").innerText = + suma;
            break;
        case "resta":
            let resta = numberOne - numberTwo;
            document.getElementById("result").innerText = + resta;
            break;
        case "multiplicacion":
            let multiplicacion = numberOne * numberTwo;
            document.getElementById("result").innerText = + multiplicacion;
            break
        case "division":
            let division = numberOne / numberTwo;
            document.getElementById("result").innerText = + division;
            break;
        default:
            document.getElementById("result").innerText = "operación incorrecta";
            break;
    }
}

function calculate() {
    operation = document.getElementById("operation").value;
    numberO = Number(document.getElementById("num1").value);
    numberT = Number(document.getElementById("num2").value);

    arimeticOperation(numberO, numberT, operation);
}