var g1 = document.getElementById("fox1");
var g2 = document.getElementById("baby1");
var g3 = document.getElementById("freddy1");
var g4 = document.getElementById("ballora1");
var g5 = document.getElementById("fox2");
var g6 = document.getElementById("baby2");
var g7 = document.getElementById("freddy2");
var g8 = document.getElementById("ballora2");
var g9 = document.getElementById("fox3");
var g10 = document.getElementById("baby3");
var g11 = document.getElementById("freddy3");
var g12 = document.getElementById("ballora3");
var g13 = document.getElementById("fox4");
var g14 = document.getElementById("baby4");
var g15 = document.getElementById("freddy4");
var g16 = document.getElementById("ballora4");
function showModal() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("text1").classList.remove("hide");
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}
function showWelcome() {
  document.getElementById("welcomeModal").style.display = "flex";
}

function closeWelcome() {
  document.getElementById("welcomeModal").style.display = "none";

  var backgroundMusic = document.getElementById("backgroundMusic");

  backgroundMusic.volume = 0.5;
  backgroundMusic.play();
}
function changeImage(image, first, second, third, fourth, room) {
  if (image.src.match(first)) {
    image.src = second;
  } 
  else if (image.src.match(second)) {
    image.src = third;
  } 
  else if (image.src.match(third)) {
    if (fourth) {
      image.src = fourth;
    } else {
      image.src = first;
    }
  } 
  else if (fourth && image.src.match(fourth)) {
    image.src = first;
  }

  if (room == 1) {
    checkAnswer1();
  } else if (room == 2) {
    checkAnswer2();
  } else if (room == 3) {
    checkAnswer3();
  } else if (room == 4) {
    checkAnswer4();
  }
}


function checkAnswer1() {
  if (
    g1.src.match("images/newbabyhead_left.png") &&
    g2.src.match("images/newbabyhead_right.png") &&
    g3.src.match("images/newbaby_leftleg.png") &&
    g4.src.match("images/newbaby_rightleg.png")
  ) {
    g1.style.opacity = "0.5";
    g2.style.opacity = "0.5";
    g3.style.opacity = "0.5";
    g4.style.opacity = "0.5";

    g1.removeAttribute("onclick");
    g2.removeAttribute("onclick");
    g3.removeAttribute("onclick");
    g4.removeAttribute("onclick");

    document.getElementById("number8").classList.remove("hide");
    document.getElementById("right").play();
  }
}

function checkAnswer2() {
  if (
    g5.src.match("images/newfoxy_headleft.png") &&
    g6.src.match("images/newfoxy_headright.png") &&
    g7.src.match("images/newfoxy_leftleg.png") &&
    g8.src.match("images/newfoxy_rightleg.png")
  ) {
    g5.style.opacity = "0.5";
    g6.style.opacity = "0.5";
    g7.style.opacity = "0.5";
    g8.style.opacity = "0.5";

    g5.removeAttribute("onclick");
    g6.removeAttribute("onclick");
    g7.removeAttribute("onclick");
    g8.removeAttribute("onclick");

    document.getElementById("number6").classList.remove("hide");
    document.getElementById("right").play();
  }
}

function checkAnswer3() {
  if (
    g10.src.match("images/newfreddy_righthead.png") &&
    g9.src.match("images/newfreddy_headleft.png") &&
    g11.src.match("images/newfreddy_leftleg.png") &&
    g12.src.match("images/newfreddy_right_leg.png")
  ) {
    g10.style.opacity = "0.5";
    g9.style.opacity = "0.5";
    g11.style.opacity = "0.5";
    g12.style.opacity = "0.5";

    g9.removeAttribute("onclick");
    g10.removeAttribute("onclick");
    g11.removeAttribute("onclick");
    g11.removeAttribute("onclick");

    document.getElementById("number2").classList.remove("hide");
    document.getElementById("right").play();
  }
}

function checkAnswer4() {
  if (
    g14.src.match("images/newballora_headright.png") &&
    g13.src.match("images/newballora_headleft.png") &&
    g15.src.match("images/newballora_leftleg.png") &&
    g16.src.match("images/newballora_rightleg.png")
  ) {
    g14.style.opacity = "0.5";
    g13.style.opacity = "0.5";
    g15.style.opacity = "0.5";
    g16.style.opacity = "0.5";

    g14.removeAttribute("onclick");
    g13.removeAttribute("onclick");
    g15.removeAttribute("onclick");
    g16.removeAttribute("onclick");

    document.getElementById("number3").classList.remove("hide");
    document.getElementById("right").play();
  }
}

function addNumber(number) {
  document.getElementById("display").innerHTML += number;
}

function checkCode() {
  var code = document.getElementById("display").innerHTML;

  if (code == "3862") {
    document.getElementById("display").style.color = "#1ed61e";
    document.getElementById("cheer").play();
    setTimeout(function () {
      document.querySelector(".modal-body").style.display = "none";
      document.querySelector(".modal").style.display = "none";
      document.querySelector(".close").style.display = "none";
      document.querySelector(".pic1").style.display = "none";
      document.querySelector(".pic2").style.display = "none";
      document.querySelector(".pic3").style.display = "none";
      document.querySelector(".pic4").style.display = "none";
      document.querySelector(".keypad").style.display = "none";
      document.getElementById("arrow").classList.remove("hide");
    }, 1500);
  } else {
    document.getElementById("wrong").play();
    clearCode();
  }
}

function clearCode() {
  document.getElementById("display").innerHTML = "";
}

function goToLink() {
  window.location.href = "https://itzvivian09.github.io/FNAF-Escape-/";
}
window.onload = function() {
  showWelcome();
};
