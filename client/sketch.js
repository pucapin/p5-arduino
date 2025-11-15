let socket = io("http://localhost:5050", { path: "/real-time" });

let boxes = [];
let size = 20;
let margin = 100;
let scl = 50;
let speed = 0.05;
let cols, rows;

function setup() {
  createCanvas(600, 600, WEBGL);
  cols = (width - margin*2)/size;
  rows = (height - margin*2)/size;

  for(let i =0; i<cols; i++) {
    boxes[i] = [];
    // Populate the array with empty arrays, then you have height and width :3
    for(let j =0; j<rows; j++) {

      let x = -width /2 + margin + size/2 + i*size;
      let y = -height /2 + margin + size/2 + j*size;
      let z = 0;

      let distance = dist(x, y, 0, 0);
      // dist : calculates the distance between 2 points
      
      let angle = map(distance, 0, width/2, 0, TWO_PI);

      boxes[i][j] = new Box(x, y, z, angle, scl, speed);

    }
  }
}

function draw() {
  background(0);
  orbitControl();
  //Allows you to rotate the object
  //let m = map(mouseX, 0, width, 0, TWO_PI);

  for(let i=0; i<cols; i++) {
    for(let j=0; j<rows; j++) {
      //boxes[i][j].angle = m;
      boxes[i][j].update();
      boxes[i][j].display();
    }

  }
  
}

socket.on("duinoVal", (data) => {
  console.log(data);
  let color;
  if (data.yellowValue == 0 && data.redValue == 0) {
    color = 'mix';
  } else if (data.redValue == 1 && data.yellowValue == 1) {
    color = 'none';
  } else if (data.redValue == 0) {
    color = 'red';
  } else if(data.yellowValue == 0) {
    color = 'yellow';
  }
    for(let i=0; i<cols; i++) {
    for(let j=0; j<rows; j++) {
      boxes[i][j].updateSpeed(data.potValue);
      boxes[i][j].updateColor(color);
    }
  }
});