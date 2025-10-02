document.querySelector(".color00").addEventListener("input", bbcolor);
document.querySelector(".color01").addEventListener("input", bbcolor);
let color00 = document.querySelector(".color00");
let color01 = document.querySelector(".color01");
let body = document.querySelector("body");
function bbcolor() {
  body.style.background =
    "linear-gradient( to right," + color00.value + "," + color01.value + ")";
}

document.querySelector(".color1").addEventListener("input", bcolor);
document.querySelector(".color2").addEventListener("input", bcolor);
document.querySelector(".color3").addEventListener("input", bcolor);
document.querySelector(".color4").addEventListener("input", bcolor);
document.querySelector(".color5").addEventListener("input", bcolor);
document.querySelector(".color6").addEventListener("input", bcolor);
document.querySelector(".color7").addEventListener("input", bcolor);
let color1 = document.querySelector(".color1");
let color2 = document.querySelector(".color2");
let color3 = document.querySelector(".color3");
let color4 = document.querySelector(".color4");
let color5 = document.querySelector(".color5");
let color6 = document.querySelector(".color6");
let color7 = document.querySelector(".color7");
let boxbody = document.querySelector("#box");
function bcolor() {
  boxbody.style.background =
    "radial-gradient(circle at center, " +
    color1.value +
    ", " +
    color2.value +
    ", " +
    color3.value +
    ", " +
    color4.value +
    ", " +
    color5.value +
    ", " +
    color6.value +
    ", " +
    color7.value +
    ")";
}

document.querySelector(".color8").addEventListener("input", changePTextColor);
let content = document.querySelectorAll("p");
let color8 = document.querySelector(".color8");
function changePTextColor() {
  for (i = 0; i < content.length; i++) {
    content[i].style.color = color8.value;
  }
}

document.querySelector(".color9").addEventListener("input", changeHTextColor);
let content1 = document.querySelectorAll("h2");
let color9 = document.querySelector(".color9");
function changeHTextColor() {
  for (i = 0; i < content1.length; i++) {
    content1[i].style.color = color9.value;
  }
}
