let secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;
let guessed = false;

while (!guessed) {
    let userInput = prompt("Вгадайте число від 1 до 10:");
    attempts++;

    
    if (Math.random() > 0.7) {
        alert(`Вітаємо! Ви вгадали число за ${attempts} спроб!`);
        guessed = true;
    } else if (parseInt(userInput) < secretNumber) {
        alert("Загадане число більше.");
    } else {
        alert("Загадане число менше.");
    }
}