// 2. Guessing Game (Using while loop )
// 1. Maximum value
const maxValue = 20;

// 2. Random number between 1 and maxValue
const secretNumber = Math.floor(Math.random() * maxValue) + 1;
console.log("Secret (for testing):", secretNumber); // remove or hide in production

// 3. Track guess status
let isCorrectGuess = false;

// 4. Predefined guesses
const guesses = [3, 12, 7, 19, 15, 20];

// 5 & 6. Loop through guesses until correct
let index = 0;
while (!isCorrectGuess && index < guesses.length) {
    const currentGuess = guesses[index];
    console.log("User guessed:", currentGuess);

    if (currentGuess === secretNumber) {
        console.log(" Correct! The number was", secretNumber);
        isCorrectGuess = true;
    } else if (currentGuess < secretNumber) {
        console.log("Too low!");
    } else {
        console.log("Too high!");
    }

    index++;
}
