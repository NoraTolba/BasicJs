let count = 0;
const counterSpan = document.getElementById('counter');

function tickUp() {
    count++;
    document.getElementById('counter').innerText = count;
    console.log("Current count is: " + count); 
}

function tickDown() {
    count--;
    document.getElementById('counter').innerText = count;
    console.log("Current count is: " + count);
}

function runForLoop() {
    let result = "";
    for (let i = 0; i <= count; i++) {
        result += i + " ";
    }
    document.getElementById('forLoopResult').innerText = result.trim();
}

function showOddNumbers() {
    let result = "";
    for (let i = 1; i <= count; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }
    document.getElementById('oddNumberResult').innerText = result.trim();
}

function addMultiplesToArray() {
    let multiples = [];
    for (let i = 5; i <= count; i += 5) {
        multiples.push(i);
    }
    multiples.reverse();
    console.log(multiples);
}

function printCarObject() {
    const car = {
        cType: document.getElementById('carType').value,
        cMPG: document.getElementById('carMPG').value,
        cColor: document.getElementById('carColor').value
    };
    console.log(car);
}

function loadCar(carNum) {
    let selectedCar;
    if (carNum === 1) selectedCar = carObject1;
    else if (carNum === 2) selectedCar = carObject2;
    else if (carNum === 3) selectedCar = carObject3;

    if (selectedCar) {
        document.getElementById('carType').value = selectedCar.cType;
        document.getElementById('carMPG').value = selectedCar.cMPG;
        document.getElementById('carColor').value = selectedCar.cColor;
    }
}

function changeColor(colorId) {
    const p = document.getElementById('styleParagraph');
    if (colorId === 1) p.style.color = "red";
    else if (colorId === 2) p.style.color = "green";
    else if (colorId === 3) p.style.color = "blue";
}