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
function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}
function showModal() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("text1").classList.remove("hide");
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

/*function closeWelcome() {
document.getElementById("welcomeModal").style.display = "none";}*/
function changeTopRight1() {
  if (g2.src.match("images/newbabyhead_right.png")) {
    g2.src = "images/newfoxy_headright.png";
  } else if (g2.src.match("images/newfoxy_headright.png")) {
    g2.src = "images/newfreddy_righthead.png";
  } else if (g2.src.match("images/newfreddy_righthead.png")) {
    g2.src = "images/newballora_headright.png";
  } else if (g2.src.match("images/newballora_headright.png")) {
    g2.src = "images/newbabyhead_right.png";
  }
  checkAnswer1();
}

function changeTopLeft1() {
  if (g1.src.match("images/newfoxy_headleft.png")) {
    g1.src = "images/newfreddy_headleft.png";
  } else if (g1.src.match("images/newfreddy_headleft.png")) {
    g1.src = "images/newbabyhead_left.png";
  } else if (g1.src.match("images/newbabyhead_left.png")) {
    g1.src = "images/newfoxy_headleft.png";
  }
  checkAnswer1();
}

function changeBottomLeft1() {
  if (g3.src.match("images/newfreddy_leftleg.png")) {
    g3.src = "images/newbaby_leftleg.png";
  } else if (g3.src.match("images/newbaby_leftleg.png")) {
    g3.src = "images/newballora_leftleg.png";
  } else if (g3.src.match("images/newballora_leftleg.png")) {
    g3.src = "images/newfreddy_leftleg.png";
  }
  checkAnswer1();
}

function changeBottomRight1() {
  if (g4.src.match("images/newballora_rightleg.png")) {
    g4.src = "images/newfoxy_rightleg.png";
  } else if (g4.src.match("images/newfoxy_rightleg.png")) {
    g4.src = "images/newbaby_rightleg.png";
  } else if (g4.src.match("images/newbaby_rightleg.png")) {
    g4.src = "images/newballora_rightleg.png";
  }
  checkAnswer1();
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

function changeTopRight2() {
  if (g6.src.match("images/newbabyhead_right.png")) {
    g6.src = "images/newfoxy_headright.png";
  } else if (g6.src.match("images/newfoxy_headright.png")) {
    g6.src = "images/newfreddy_righthead.png";
  } else if (g6.src.match("images/newfreddy_righthead.png")) {
    g6.src = "images/newballora_headright.png";
  } else if (g6.src.match("images/newballora_headright.png")) {
    g6.src = "images/newbabyhead_right.png";
  }
  checkAnswer2();
}

function changeTopLeft2() {
  if (g5.src.match("images/newfoxy_headleft.png")) {
    g5.src = "images/newbabyhead_left.png";
  } else if (g5.src.match("images/newbabyhead_left.png")) {
    g5.src = "images/newballora_headleft.png";
  } else if (g5.src.match("images/newballora_headleft.png")) {
    g5.src = "images/newfoxy_headleft.png";
  }
  checkAnswer2();
}

function changeBottomLeft2() {
  if (g7.src.match("images/newfreddy_leftleg.png")) {
    g7.src = "images/newbaby_leftleg.png";
  } else if (g7.src.match("images/newbaby_leftleg.png")) {
    g7.src = "images/newfoxy_leftleg.png";
  } else if (g7.src.match("images/newfoxy_leftleg.png")) {
    g7.src = "images/newfreddy_leftleg.png";
  }
  checkAnswer2();
}

function changeBottomRight2() {
  if (g8.src.match("images/newballora_rightleg.png")) {
    g8.src = "images/newfoxy_rightleg.png";
  } else if (g8.src.match("images/newfoxy_rightleg.png")) {
    g8.src = "images/newfreddy_right_leg.png";
  } else if (g8.src.match("images/newfreddy_right_leg.png")) {
    g8.src = "images/newballora_rightleg.png";
  }
  checkAnswer2();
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

function changeTopRight3() {
  if (g10.src.match("images/newbabyhead_right.png")) {
    g10.src = "images/newfoxy_headright.png";
  } else if (g10.src.match("images/newfoxy_headright.png")) {
    g10.src = "images/newfreddy_righthead.png";
  } else if (g10.src.match("images/newfreddy_righthead.png")) {
    g10.src = "images/newballora_headright.png";
  } else if (g10.src.match("images/newballora_headright.png")) {
    g10.src = "images/newbabyhead_right.png";
  }
  checkAnswer3();
}

function changeTopLeft3() {
  if (g9.src.match("images/newfoxy_headleft.png")) {
    g9.src = "images/newballora_headleft.png";
  } else if (g9.src.match("images/newballora_headleft.png")) {
    g9.src = "images/newfreddy_headleft.png";
  } else if (g9.src.match("images/newfreddy_headleft.png")) {
    g9.src = "images/newfoxy_headleft.png";
  }
  checkAnswer3();
}

function changeBottomLeft3() {
  if (g11.src.match("images/newfreddy_leftleg.png")) {
    g11.src = "images/newbaby_leftleg.png";
  } else if (g11.src.match("images/newbaby_leftleg.png")) {
    g11.src = "images/newfoxy_leftleg.png";
  } else if (g11.src.match("images/newfoxy_leftleg.png")) {
    g11.src = "images/newfreddy_leftleg.png";
  }
  checkAnswer3();
}

function changeBottomRight3() {
  if (g12.src.match("images/newballora_rightleg.png")) {
    g12.src = "images/newbaby_rightleg.png";
  } else if (g12.src.match("images/newbaby_rightleg.png")) {
    g12.src = "images/newfreddy_right_leg.png";
  } else if (g12.src.match("images/newfreddy_right_leg.png")) {
    g12.src = "images/newballora_rightleg.png";
  }
  checkAnswer3();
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
function changeTopRight4() {
  if (g14.src.match("images/newbabyhead_right.png")) {
    g14.src = "images/newfoxy_headright.png";
  } else if (g14.src.match("images/newfoxy_headright.png")) {
    g14.src = "images/newfreddy_righthead.png";
  } else if (g14.src.match("images/newfreddy_righthead.png")) {
    g14.src = "images/newballora_headright.png";
  } else if (g14.src.match("images/newballora_headright.png")) {
    g14.src = "images/newbabyhead_right.png";
  }
  checkAnswer4();
}
function changeTopLeft4() {
  if (g13.src.match("images/newfoxy_headleft.png")) {
    g13.src = "images/newbabyhead_left.png";
  } else if (g13.src.match("images/newbabyhead_left.png")) {
    g13.src = "images/newballora_headleft.png";
  } else if (g13.src.match("images/newballora_headleft.png")) {
    g13.src = "images/newfoxy_headleft.png";
  }
  checkAnswer4();
}

function changeBottomLeft4() {
  if (g15.src.match("images/newfreddy_leftleg.png")) {
    g15.src = "images/newfoxy_leftleg.png";
  } else if (g15.src.match("images/newfoxy_leftleg.png")) {
    g15.src = "images/newballora_leftleg.png";
  } else if (g15.src.match("images/newballora_leftleg.png")) {
    g15.src = "images/newfreddy_leftleg.png";
  }
  checkAnswer4();
}
function changeBottomRight4() {
  if (g16.src.match("images/newballora_rightleg.png")) {
    g16.src = "images/newfreddy_right_leg.png";
  } else if (g16.src.match("images/newfreddy_right_leg.png")) {
    g16.src = "images/newbaby_rightleg.png";
  } else if (g16.src.match("images/newbaby_rightleg.png")) {
    g16.src = "images/newballora_rightleg.png";
  }
  checkAnswer4();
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
  window.location.href = "https://crkmlp.csb.app/";
}

var backgroundMusic = new Audio("sounds/background.wav");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.5;

backgroundMusic.play();


backgroundMusic.loop = true;
backgroundMusic.volume = 0.5;

backgroundMusic.play();
