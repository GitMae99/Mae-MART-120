//Warrior Image variables
var char_image;
var char_shape_x = 50;
var char_shape_y = 50;

// Mouse Click Shape
var mouse_shape_x;
var mouse_shape_y;
var biteSize;
var startAngle;
var endAngle;
var baseAngle;

//Left Bottom Obstacles variables
var obstacle1_x1 = 0;
var obstacle1_y1 = 500;
var obstacle1_x2 = 340;
var obstacle1_y2 = 450;
var obstacle1_x3 = 300;
var obstacle1_y3 = 600;
var obstacle1_x4 = 0;
var obstacle1_y4 = 600;

//Right Bottom Obstacles variables
var obstacle2_x1 = 420;
var obstacle2_y1 = 450;
var obstacle2_x2 = 475;
var obstacle2_y2 = 550;
var obstacle2_x3 = 600;
var obstacle2_y3 = 550;
var obstacle2_x4 = 600;
var obstacle2_y4 = 500;

//Bottom Obstacles Movement variables
var obstacleX1 = 0;
var obstacleX2 = -600;
var obstacleSpeed = 1  //Speed movement to right

//Small Obstacles variables
var smallObs1_x = 100;
var smallObs1_y = 150;
var smallObs1_speedX = 1.5;
var smallObs1_speedY = 1.0;

var smallObs2_x = 400;
var smallObs2_y = 250;
var smallObs2_speedX = -1.8;
var smallObs2_speedY = 1.5;

//Need to Load Warrior Image into memory before starting
function preload() {
  char_image = loadImage('portrait.png');
}

function setup() {
  createCanvas(600, 550);
}
function draw() {
  background(0, 100, 0);

  mousecoordinates();

  charactercoordinates();

  drawCharacter();

  drawObstacles();

  drawPacWoman();

  drawSmallObstacles();

  youWin();

  CreateBorder(10);
}

function mouseClicked() {
  mouse_shape_x = mouseX;
  mouse_shape_y = mouseY;
}

function drawPacWoman() {
  biteSize = PI / 12;
  startAngle = biteSize * sin(frameCount * 0.1) + biteSize;
  endAngle = TWO_PI - startAngle;
  baseAngle = 1.2 * PI;
  //background(0);
  fill(24, 200, 29);
  arc(mouse_shape_x, mouse_shape_y, 40, 40, baseAngle + startAngle, baseAngle + endAngle, PIE);
}
function CreateBorder(thickness) {
  //top border
  fill('pink');
  rect(0, 0, width, thickness);
  //left border
  fill('purple');
  rect(0, thickness, thickness, height - (thickness * 2));
  //bottom border
  fill('blue');
  rect(0, height - thickness, width, thickness);
  //right upper border
  fill('orange');
  rect(width - thickness, thickness, thickness, height - (thickness * 2));
}

function drawCharacter() {
  image(char_image, char_shape_x, char_shape_y, 60, 80);
}

function drawObstacles() {
  obstacleX1 += obstacleSpeed;
  obstacleX2 += obstacleSpeed;
  if (obstacleX1 >= width) {
    obstacleX1 = -600;
  }
  if (obstacleX2 >= width) {
    obstacleX2 = -600;
  }

  drawSingleSet(obstacleX1);
  drawSingleSet(obstacleX2);
}
function drawSingleSet(startX) {

  fill("red");
  quad(obstacle1_x1 + startX, obstacle1_y1, obstacle1_x2 + startX, obstacle1_y2, obstacle1_x3 + startX, obstacle1_y3, obstacle1_x4 + startX, obstacle1_y4);
  fill("magenta");
  quad(obstacle2_x1 + startX, obstacle2_y1, obstacle2_x2 + startX, obstacle2_y2, obstacle2_x3 + startX, obstacle2_y3, obstacle2_x4 + startX, obstacle2_y4);
  fill(255)
  text("<--- Exit Here --->", obstacle1_x2 + startX, obstacle1_y2 + 75);
}

function mousecoordinates() {
  //Mouse Cordinates
  fill(255);
  noStroke();
  textSize(12);
  text("x: " + round(mouseX) + ", y: " + round(mouseY), 10, 20);
}

//Player's Coordinates
function charactercoordinates() {
  text("Warrior x:  " + char_shape_x + " Warrior y: " + char_shape_y, 430, 20);

  if (keyIsDown(68)) {
    char_shape_x += 3;
  }
  else if (keyIsDown(65)) {
    char_shape_x -= 3;
  }
  if (keyIsDown(83)) {
    char_shape_y += 10;
  }
  else if (keyIsDown(87)) {
    char_shape_y -= 10;
  }
}

function youWin() {
  var gapLeft1 = 330 + obstacleX1;
  var gapRight1 = 365 + obstacleX1;

  var gapLeft2 = 330 + obstacleX2;
  var gapRight2 = 365 + obstacleX2;

  var inGap1 = (char_shape_x > gapLeft1 && char_shape_x <= gapRight1);
  var inGap2 = (char_shape_x > gapLeft2 && char_shape_x <= gapRight2);

  if ((inGap1 || inGap2) && char_shape_y > 450) {
    background(100, 200, 0);
    fill(0);
    textSize(30);
    text("You Win!!", 150, 200);
    noLoop(); //Stop the game
  }
}

// Random ellipse obstacles
function drawSmallObstacles() {
  moveSmallObstacle1();
  moveSmallObstacle2();

  fill(255, 165, 0);
  ellipse(smallObs1_x, smallObs1_y, 50, 20);
  fill(0, 225, 255);
  ellipse(smallObs2_x, smallObs2_y, 20, 45);
}

function moveSmallObstacle1() {
  smallObs1_x += smallObs1_speedX;
  smallObs1_y += smallObs1_speedY;
  if (smallObs1_x > width) {
    smallObs1_x = 0;
  }
  if (smallObs1_x < 0) {
    smallObs1_x = width;
  }
  if (smallObs1_y > height) {
    smallObs1_y = 0;
  }
  if (smallObs1_y < 0) {
    smallObs1_y = height;
  }
}

function moveSmallObstacle2() {
  smallObs2_x += smallObs2_speedX;
  smallObs2_y += smallObs2_speedY;
  if (smallObs2_x > width) {
    smallObs2_x = 0;
  }
  if (smallObs2_x < 0) {
    smallObs2_x = width;
  }
  if (smallObs2_y > height) {
    smallObs2_y = 0;
  }
  if (smallObs2_y < 0) {
    smallObs2_y = height;
  }
}