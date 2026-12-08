console.log("Preload running...");

// loop through all the content you want to preload
var images = [];
function preload() {
  for (var i = 0; i < arguments.length; i++) {
    images[i] = new Image();
    images[i].src = preload.arguments[i];
  }
}

// images and sounds
preload(
  "images/keypad.png",
  "images/fnaf sister location background.jpg",
  "images/newfoxy_headleft.png",
  "images/newbabyhead_right.png",
  "images/newfreddy_leftleg.png",
  "images/newballora_rightleg.png"
);
