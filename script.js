let screen = document.querySelector(".input-screen");
let buttons = document.querySelectorAll(".btn");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let value = btn.innerText;
    console.log(value);
    // console.log("hello");

    // screen.value = screen.value + value;

    if (value == "AC") {
      screen.value = "";
    } else if (value == "Back") {
      screen.value = screen.value.slice(0, -1);
    } else if (value == "%") {
      screen.value = parseFloat(screen.value) / 100;
    } else if (value == "=") {
      function calculate() {
        return Function("return " + screen.value)();
      }
      screen.value = calculate();
    } else {
      screen.value = screen.value + value;
    }
  });
});
