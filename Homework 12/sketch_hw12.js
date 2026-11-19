//Warrior Image variables
var char_image;
var char_shape_x = 50;
var char_shape_y = 50;

// Mouse Click Shape (PacWoman)
var mouse_shape_x;
var mouse_shape_y;
var biteSize;
var startAngle;
var endAngle;
var baseAngle;

//Shooting Projectiles
var bullet_x = [];
var bullet_y = [];
var shooting = false;
var bulletSpeed = 15;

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
var colors = ["red", "green", "blue"];
var red = [];
var blue = [];
var green = [];
var smallObs_Xs = []; //100;
var smallObs_Ys = []; //150;
var smallObs_speedX = []; //1.5;
var smallObs_speedY = []; //1.0;
var ellipseWidth = [];
var ellipseHeight = [];
var X = 50;
var Y = 50;

//Need to Load Warrior Image into memory before starting
function preload() {
  char_image = loadImage('portrait.png');
}

function setup() {
  createCanvas(600, 550);

  //Setup floating small ellipses
  for (var i = 0; i < 10; i++) {
    smallObs_Xs[i] = X;
    smallObs_Ys[i] = Y;
    ellipseWidth[i] = random(10, 30);
    ellipseHeight[i] = random(10, 30);
    smallObs_speedX[i] = random(-2, 5);
    smallObs_speedY[i] = random(-5, 5);
    red[i] = random(255);
    blue[i] = random(255);
    green[i] = random(255);
    X += 50;
    Y += 25;


  }
}
function draw() {
  background(0, 100, 0);

  mousecoordinates();

  //isCollision;

  charactercoordinates();

  drawCharacter();

  drawObstacles();

  drawPacWoman();

  drawBullets();

  drawSmallObstacles();

  CheckBulletCollisions();  
  
  youWin();

  CreateBorder(10);
}

//Mouse clicks expel bullets
function mouseClicked() {
  mouse_shape_x = mouseX;
  mouse_shape_y = mouseY;
  shooting = true;
  bullet_x.push(mouse_shape_x)
  bullet_y.push(mouse_shape_y);
}

function drawPacWoman() {
  biteSize = PI / 12;
  startAngle = biteSize;
  //startAngle = biteSize * sin(frameCount * 0.2) + biteSize;
  endAngle = TWO_PI - startAngle;
  baseAngle = 1.5 * PI;
  fill(24, 200, 29);
  arc(mouse_shape_x, mouse_shape_y, 40, 40, baseAngle + startAngle, baseAngle + endAngle, PIE);
  fill(255);
}

function drawBullets() {
  fill(255, 255, 0);

  for (var i = bullet_x.length - 1; i >= 0; i--) {
    ellipse(bullet_x[i], bullet_y[i], 12, 12);
    bullet_y[i] -= bulletSpeed;
    if (bullet_y[i] < 0) {
      bullet_x.splice(i, 1);
      bullet_y.splice(i, 1);
    }
  }
}

function CheckBulletCollisions(){
  if (shooting) {
    for (var b = bullet_x.length - 1; b >= 0; b--) {
      for (var i = 0; i < smallObs_Xs.length; i++) {
        if (ellipseWidth[i] > 0 && ellipseHeight[i] > 0) {
          var d = dist(bullet_x[b], bullet_y[b], smallObs_Xs[i], smallObs_Ys[i]);
          var hitRadius = max(ellipseWidth[i], ellipseHeight[i]) * 0.5;

          if (d < hitRadius) {
            ellipseWidth[i] = 0;
            ellipseHeight[i] = 0;
            bullet_x.splice(b, 1);
            bullet_y.splice(b, 1);
            break;
          }
        }
      }
    }

    if (bullet_x.length === 0) {
      shooting = false;
    }
  }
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
  for (var i = 0; i < 10; i++) {
    fill(blue[i], red[i], green[i]);
    ellipse(smallObs_Xs[i], smallObs_Ys[i], ellipseWidth[i], ellipseHeight[i]);
    //rect(smallObs_Xs[i]+random(5,25), smallObs_Ys[i]+random(5,25), ellipseWidth[i], ellipseHeight[i]);
    fill(0, 225, 255);

    if (smallObs_Xs[i] > width) {
      smallObs_Xs[i] = 0;
    }
    if (smallObs_Xs[i] < 0) {
      smallObs_Xs[i] = width;
    }
    if (smallObs_Ys[i] > height) {
      smallObs_Ys[i] = 0;
    }
    if (smallObs_Ys[i] < 0) {
      smallObs_Ys[i] = height;
    }
    smallObs_Xs[i] += smallObs_speedX[i];
    smallObs_Ys[i] += smallObs_speedY[i];
  }
}