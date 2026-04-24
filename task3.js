let number = 5674;

function calculateDigits(num) {
    let digits = num.toString().split('');
    let result = digits.reduce((acc, digit) => acc * parseInt(digit), 1); 
    console.log(`Результат операції над цифрами: ${result}`);
}

calculateDigits(number);