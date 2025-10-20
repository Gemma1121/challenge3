let catX, catY, catSize;
let tailAngle = 0; 
let tailSpeed = 0.05;

function setup() {
  createCanvas(400, 400);
  catX = width / 2;
  catY = 300;
  catSize = 80;
  frameRate(60);
  textSize(14);
  textAlign(LEFT, TOP);
}

function drawCat(x, y, size) {
  fill('#FFDAB9');
  ellipse(x, y, size * 2);

  let headSize = size * 0.6;
  ellipse(x, y - size - headSize / 2, headSize * 2);

  let earSize = headSize * 0.5;
  for (let i = -1; i <= 1; i += 2) {
    let earX = x + i * headSize * 0.5;
    let earY = y - size - headSize;
    triangle(
      earX, earY,
      earX + i * earSize, earY - earSize,
      earX + i * earSize * 0.5, earY
    );
  }

  let eyeSize = headSize * 0.1;
  for (let i = -1; i <= 1; i += 2) {
    let eyeX = x + i * headSize * 0.2;
    let eyeY = y - size - headSize * 0.2;
    
    fill(255); 
    ellipse(eyeX, eyeY, eyeSize * 2);

    fill(0);
    let dx = mouseX - eyeX;
    let dy = mouseY - eyeY;
    let angle = atan2(dy, dx);
    let pupilOffset = eyeSize * 0.5;
    ellipse(eyeX + cos(angle) * pupilOffset, eyeY + sin(angle) * pupilOffset, eyeSize);
  }

  fill('pink');
  triangle(
    x, y - size - headSize * 0.1,
    x - headSize * 0.08, y - size - headSize * 0.05,
    x + headSize * 0.08, y - size - headSize * 0.05
  );

  stroke(0);
  for (let i = -1; i <= 1; i += 2) {
    for (let j = -1; j <= 1; j++) {
      let startX = x + i * headSize * 0.1;
      let startY = y - size - headSize * 0.05 + j * 5 + random(-1, 1);
      line(startX, startY, startX + i * 20, startY + j * 2 + random(-1, 1));
    }
  }

  push();
  translate(x - size, y + size * 0.5);
  let tailDir = map(mouseX, 0, width, -PI/8, PI/8); 
  rotate(sin(tailAngle) * PI / 6 + tailDir);
  stroke('#FFDAB9');
  strokeWeight(10);
  line(0, 0, -size * 0.8, 0);
  pop();
}

function draw() {
  background(220);

  catX = width / 2 + sin(frameCount * 0.02) * 20;
  catY = 300 + cos(frameCount * 0.01) * 5 + map(mouseY, 0, height, -10, 10);

  drawCat(catX, catY, catSize);

  tailAngle += tailSpeed;

  fill(0);
  noStroke();
  text(`Mouse: (${mouseX}, ${mouseY})`, 10, 10);
}
