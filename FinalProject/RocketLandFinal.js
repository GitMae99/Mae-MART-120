// Rocket position and velocity
let rocketX;
let rocketY;
let vx = 0;
let vy = 0;

let coneX = 0;
let conevX = 0;
let coneY = 0;
let conevY = 0;
let bodyY = 0;
let bodyVy = 0;

// Tuning variables
let gravity = 0.025;
let thrustPower = 0.07;
let sidePower = 0.05;
let maxSafeSpeed = 2.0;
let maxSafeSideSpeed = 1.2;

//Scoring
let score = 0;
let highScore = 0;
let streak = 0;
let lastRoundPoints = 0;
let maxFuel = 100;
let fuel = 100;

// Landing pad
let padX = 0;
let padW = 160;
let groundY = 390;
let padSpeed = 0.65;
let craterX = [90, 210, 470, 585];
let craterW = [38, 26, 44, 30];
let craterH = [9, 7, 10, 8];

// Stars
let bgStarX = [];
let bgStarY = [];
let bgStarSize = [];
let bgStarTwinkle = [];

// Game state: "START", "PLAY", "LANDED", or "CRASHED"
let gameState = "START";

function setup() {
    createCanvas(640, 440);
    prepareLaunch();
    for (let i = 0; i < 80; i++) {
        bgStarX.push(random(width));
        bgStarY.push(random(0, groundY - 20));
        bgStarSize.push(random(1.5, 3.5));
        bgStarTwinkle.push(random(TWO_PI));
    }
}

function draw() {
    background(10, 15, 30);
    drawStars();
    drawPlanetSurface();
    drawGameData();

    if (gameState === "PLAY") {
        updateRocket();
        updatePlanetRotation();
        checkLanding();
    }

    drawRocket();

    if (gameState === "START") {
        showMessageBox(
            "Lunar Approach",
            "Watch your fuel, ease off the fall, and hit the center of the blue pad",
            "Controls: UP/W (Thrust)  *  LEFT/RIGHT or A/D (Steer)",
            color(140, 210, 255)
        );
    }

    else if (gameState === "LANDED") {
        showMessageBox(
            "Safe Touchdown",
            "+" + lastRoundPoints + " pts  (Streak: " + streak + "x)",
            "You kept your cone on!! Nice job!",
            color(140, 240, 180)
        );
    } else if (gameState === "CRASHED") {
        updateCrashedPieces();
        showMessageBox(
            "Darn, you lost your cone!!",
            "Too Fast or Off-Target --- Streak Reset",
            "Keep both speed readouts green before touchdown.",
            color(255, 150, 140)
        );
    }
}

function prepareLaunch() {
    rocketX = width / 2;
    rocketY = 70;
    vx = 0;
    vy = 0;
    fuel = maxFuel;
    coneX = 0;
    conevX = 0;
    coneY = 0;
    conevY = 0;
    bodyY = 0;
    bodyVy = 0;
    padX = random(40, width - padW - 40);
}

function startOrRestartGame() {
    prepareLaunch();
    gameState = "PLAY";
}

function keyPressed() {
    if (keyCode === ENTER) {
        if (gameState === "START" || gameState === "LANDED" || gameState === "CRASHED") {
            startOrRestartGame();
        }
    }
}

function updateRocket() {
    // Gravity pulls the rocket downward
    vy += gravity;

    if (fuel > 0) {
        // Up / W slows downward fall
        if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
            vy -= thrustPower;
            fuel = max(0, fuel - 0.32);
        }

        // Left / Right (or A / D) nudges horizontally
        if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
            vx -= sidePower;
            fuel = max(0, fuel - 0.14);
        }
        if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
            vx += sidePower;
            fuel = max(0, fuel - 0.14);
        }
    }

    // Keep speeds manageable
    vy = constrain(vy, -3, 5);
    vx = constrain(vx, -2.5, 2.5);

    rocketX += vx;
    rocketY += vy;

    // Keep inside left/right edges
    rocketX = constrain(rocketX, 20, width - 20);
}

function updatePlanetRotation() {
    padX += padSpeed;

    //Wrap landing pad across left and right edges
    if (padX > width) {
        padX = -padW;
    }
    else if (padX + padW < 0) {
        padX = width;
    }

    // Move craters
    for (let i = 0; i < craterX.length; i++) {
        craterX[i] += padSpeed;

        if (craterX[i] > width + craterW[i]) {
            craterX[i] = -craterW[i];
        }
        else if (craterX[i] + craterW[i] < 0) {
            craterX[i] = width + craterW[i];
        }
    }
}

function checkLanding() {
    let rocketBottom = rocketY + 20;

    if (rocketBottom >= groundY) {
        rocketY = groundY - 20;

        let onPad = rocketX > padX && rocketX < padX + padW;
        let gentleSpeed = abs(vy) <= maxSafeSpeed && abs(vx) <= maxSafeSideSpeed;

        if (onPad && gentleSpeed) {
            gameState = "LANDED";
            streak++;
            calculateScore();
        } else {
            gameState = "CRASHED";
            streak = 0;
            score = 0;
            coneX = rocketX;
            conevX = random(-1.1, 1.1);
            coneY = rocketY - 22;
            conevY = -1.6; //pops off rocket
            bodyY = rocketY;
        }
    }
}

function calculateScore() {
    // Points for just landing safely
    let basePoints = 100;

    // Soft landing bonus (up to 100 for near zero vertical speed)
    let softBonus = 0;
    let fallSpeed = abs(vy);
    if (fallSpeed < 0.5) {
        softBonus = 100;
    }
    else if (fallSpeed < 1.2) {
        softBonus = 50;
    }
    else if (fallSpeed <= maxSafeSpeed) {
        softBonus = 20;
    }

    // Center accuracy (up to 100 for hitting pad dead center)
    let padCenter = padX + padW / 2;
    let distFromCenter = abs(rocketX - padCenter);
    let accuracyBonus = 0;
    if (distFromCenter < 15) {
        accuracyBonus = 100;
    }
    else if (distFromCenter < 40) {
        accuracyBonus = 50;
    }
    else if (distFromCenter < padW / 2) {
        accuracyBonus = 20;
    }
    //Remaining fuel bonus
    let fuelBonus = round(fuel);

    // Add them up and multiply by current streak for extra bonus
    lastRoundPoints = (basePoints + softBonus + accuracyBonus + fuelBonus) * streak;
    score += lastRoundPoints;

    if (score > highScore) {
        highScore = score;
    }
}

function drawRocket() {
    if (gameState === "CRASHED") {
        let onPadNow = rocketX > padX && rocketX < padX + padW;
        let floorLimit = onPadNow ? groundY - 6 : groundY;
        let clampedBodyY = min(bodyY, floorLimit - 17);

        noStroke();

        // Separate body
        push();
        translate(rocketX, clampedBodyY);
        fill("silver");
        rectMode(CENTER);
        rect(0, 0, 18, 34, 4);
        pop();

        // Separate the nose cone drifting sideways in front
        push();
        translate(coneX, coneY);
        fill("orange");
        triangle(-9, 5, 9, 5, 0, -8);
        pop();

        return;
    }

    push();
    translate(rocketX, rocketY);

    // Landing gear
    stroke(180, 190, 205);
    strokeWeight(2);
    line(-8, 12, -13, 20);
    line(8, 12, 13, 20);
    noStroke();

    // Rocket body
    fill("silver");
    rectMode(CENTER);
    rect(0, 0, 18, 34, 4);

    // Window
    fill(60, 140, 210);
    ellipse(0, -4, 7, 7);

    // Nose cone
    fill("red");
    triangle(-9, -17, 9, -17, 0, -30);

    // Thruster visuals
    if (gameState === "PLAY" && fuel > 0) {
        // Bottom Flame
        if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
            fill(255, random(150, 210), 60);
            triangle(-6, 17, 6, 17, 0, random(28, 36));
        }
        // Right side pushing left
        if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
            fill(220, 240, 255, 200);
            triangle(9, -8, 9, -2, random(18, 23), -5);
        }
        // Left side pushing right
        if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
            fill(220, 240, 255, 200);
            triangle(-9, -8, -9, -2, random(-18, -23), -5);
        }
    }

    pop();
}

function drawStars() {
    noStroke();
    for (let i = 0; i < bgStarX.length; i++) {
        let alpha = 150 + sin(frameCount * 0.05 + bgStarTwinkle[i]) * 75;
        fill(235, 242, 255, alpha);
        ellipse(bgStarX[i], bgStarY[i], bgStarSize[i], bgStarSize[i]);
    }
}

function drawPlanetSurface() {
    // Planet ground
    noStroke();
    fill(55, 48, 68);
    rectMode(CORNER);
    rect(0, groundY, width, height - groundY);

    // Surface Craters
    fill(38, 32, 48);
    for (let i = 0; i < craterX.length; i++) {
        ellipse(craterX[i], groundY + 18, craterW[i], craterH[i]);
    }

    // Moving Landing pad
    fill(90, 200, 255);
    rect(padX, groundY - 6, padW, 6, 2);

    //Pad center
    fill(255, 230, 120);
    rect(padX + padW / 2 - 12, groundY - 6, 24, 3);
}

function drawGameData() {
    noStroke();
    textSize(13);

    //Speed monitors
    textAlign(LEFT, TOP);
    let safeV = abs(vy) <= maxSafeSpeed;
    if (safeV) {
        fill(140, 240, 180); //safe speed, greem
    }
    else {
        fill(255, 139, 130); //too fast, red
    }
    text("Vert Spd: " + nf(vy, 1, 2) + " (Max " + nf(maxSafeSpeed, 1, 1) + ")", 16, 14);

    let safeH = abs(vx) <= maxSafeSideSpeed;
    if (safeH) {
        fill(140, 240, 180); //safe speed, greem
    }
    else {
        fill(255, 139, 130); //too fast, red
    }
    text("Horiz Spd: " + nf(vx, 1, 2) + " (Max " + nf(maxSafeSideSpeed, 1, 1) + ")", 16, 34);

    //Fuel Gauge
    fill(220, 230, 245);
    text("Fuel:", 16, 56);
    fill(40, 50, 70);
    rect(55, 57, 100, 10, 3);

    if (fuel > 25) {
        fill(110, 210, 255);
    }
    else {
        fill(255, 110, 100); //low fuel warning in red
    }

    // Fuel Calculation to fill bar
    let fuelWidth = (fuel / maxFuel) * 100;
    rect(55, 57, fuelWidth, 10, 3);

    //Scores
    textAlign(RIGHT, TOP);
    fill(255, 230, 130);
    textSize(15);
    text("SCORE:  " + score, width - 16, 14);

    fill(180, 195, 220);
    textSize(13);
    text("HIGH: " + highScore, width - 16, 35);
    text("STREAK: " + streak + "x", width - 16, 54);

}

function showMessageBox(title, subtitle, hint, titleColor) {
    fill(10, 15, 30, 190);
    stroke(titleColor);
    strokeWeight(1);
    rectMode(CORNER);
    rect(60, 110, width - 120, 185, 10);
    noStroke();

    textAlign(CENTER, CENTER);
    fill(titleColor);
    textSize(24);
    text(title, width / 2, 145);

    fill(255, 235, 150);
    textSize(16);
    text(subtitle, width / 2, 180);

    fill(210, 220, 235);
    textSize(13);
    text(hint, width / 2, 210);

    fill(170, 190, 220);
    textSize(13);
    text("Click mouse anywhere or press ENTER to launch again", width / 2, 245);
}

function updateCrashedPieces() {
    let onPadNow = rocketX > padX && rocketX < padX + padW;
    let floorLimit = onPadNow ? groundY - 6 : groundY;

    // Nose cone moves sideways and drops until hitting the floor or pad
    coneX += conevX;
    coneX = constrain(coneX, 15, width - 15);

    conevY += gravity * 1.4;
    coneY += conevY;

    if (coneY + 5 >= floorLimit) {
        coneY = floorLimit - 5;
        conevY = 0;
        conevX = 0;
    }

    // Rocket body settles onto the floor or pad
    bodyVy += gravity * 1.4;
    bodyY += bodyVy;

    if (bodyY + 17 >= floorLimit) {
        bodyY = floorLimit - 17;
        bodyVy = 0;
    }
}

function mousePressed() {
    if (gameState === "LANDED" || gameState === "CRASHED" || gameState === "START") {
        startOrRestartGame();
    }
}