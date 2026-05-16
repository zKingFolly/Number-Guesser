// Getting  the elements from the DOM
const numInput = document.getElementById("numInput");
const enter = document.getElementById("enter");
const h1 = document.getElementById("h1");
// Initializing the variables
const min = 1;
const max = 100;
let attempt = 0;
let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randomNum); // debugging
enter.onclick = () => {
  let value = numInput.value; // Getting the value from the input field
  // Input validation
  if (!value) {
    h1.textContent = "Please enter a number";
    return;
  }
  if (value > 100) {
    h1.textContent = "Please enter a number between 1 and 100";
    return;
  }
  // Correct guess
  if (value == randomNum) {
    randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(randomNum);
    h1.textContent = " ";
    alert("You guessed correctly!");
  }
  // if guess is higher than the random number
  else if (value > randomNum) {
    h1.textContent = "Guess Lower";
    attempt++;
  }
  // if guess is lower than the random number
  else {
    h1.textContent = "Guess Higher";
    attempt++;
  }
  //max attempts reached
  if (attempt == 5) {
    window.alert(
      "You have reached the maximum number of attempts. The correct guess was " +
        randomNum,
    );
    attempt = 0;
    h1.textContent = " ";
    randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(randomNum); // debugging
  }
};
