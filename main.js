const numInput = document.getElementById("numInput");
const enter = document.getElementById("enter");
const h1 = document.getElementById("h1");
const min = 1;
const max = 100;
let attempt = 0;
let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randomNum);
enter.onclick = () => {
  let value = numInput.value;
  if (!value) {
    h1.textContent = "Please enter a number";
    return;
  }
  if (value == randomNum) {
    randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(randomNum);
    h1.textContent = " ";
    alert("correct");
  } else if (value > randomNum) {
    h1.textContent = "Guess Lower";
    attempt++;
  } else {
    h1.textContent = "Guess Higher";

    attempt++;
  }
  if (attempt == 5) {
    attempt = 0;
    randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log(randomNum);
    h1.textContent = " ";
    window.alert("Failed");
  }
};
