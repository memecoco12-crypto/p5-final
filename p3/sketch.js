/* 
  Haneul Character – Auto >< Wink + 6 Sparkles + GIF Save (10s)
  (캔버스 크기 600×400으로 확장한 버전)
*/

let CANVAS_W = 600, CANVAS_H = 400;  // ← 여기 사이즈 수정
let t = 0;
let headBobA = 6;
let dragOffX = 0, dragOffY = 0;
let baseX = CANVAS_W / 2, baseY = CANVAS_H / 2 + 10;
let isDragging = false;

let showGradientBG = true;
let showSparkles = true;
let longBangs = true;
let showHUD = true;

let faceMode = 1;

const L_SCL = { x: -32, y: -30 };
const R_SCL = { x: 32, y: -30 };
let lOffX = 0, lOffY = 0, rOffX = 0, rOffY = 0;
const PUPIL_RX = 9, PUPIL_RY = 6;

let eyeState = 0, eyeTimer = 0;
let bothWinkCountdown = 90;

let demoMode = false, demoStartFrame = 0;
let recording = false;

function setup() {
  pixelDensity(1);
  createCanvas(CANVAS_W, CANVAS_H);
  frameRate(10);
  resetBothWinkCountdown();
}

function draw() {
  t += 1;

  if (showGradientBG) {
    for (let y = 0; y < height; y++) {
      const c = lerpColor(color(180,210,255), color(250,240,255), y/height);
      stroke(c); 
      line(0, y, width, y);
    }
  } else background(200,225,255);

  if (demoMode) runDemoTimeline();

  if (!demoMode && eyeState === 0 && random() < 0.03) setEye(1, 2);

  if (!demoMode && eyeState === 0) {
    bothWinkCountdown--;
    if (bothWinkCountdown <= 0) {
      setEye(4, 6);
      resetBothWinkCountdown();
    }
  }

  if (eyeTimer > 0) eyeTimer--; 
  else if (eyeState !== 0) eyeState = 0;

  const bob = sin(radians((t * 12) % 360)) * headBobA;
  updatePupils(bob);

  push();
  translate(baseX + dragOffX, baseY + dragOffY + bob);
  drawCharacter();
  pop();

  drawHUD();
}

function mousePressed() {
  const dx = mouseX - (baseX + dragOffX);
  const dy = mouseY - (baseY + dragOffY);
  if (dx*dx + dy*dy < 220*220) isDragging = true;

  setEye(2, 6);
}

function mouseDragged() {
  if (isDragging) { 
    dragOffX += movedX; 
    dragOffY += movedY; 
  }
}

function mouseReleased() { isDragging = false; }

function keyPressed() {
  if (key === '1') faceMode = 1;
  if (key === '2') faceMode = 2;
  if (key === '3') faceMode = 3;
  if (key === '4') faceMode = 4;

  if (key === 'B' || key === 'b') longBangs = !longBangs;
  if (key === 'S' || key === 's') showSparkles = !showSparkles;
  if (key === 'G' || key === 'g') showGradientBG = !showGradientBG;
  if (key === 'H' || key === 'h') showHUD = !showHUD;

  if (key === 'D' || key === 'd') { 
    demoMode = !demoMode; 
    demoStartFrame = frameCount; 
  }

  if (key === 'R' || key === 'r') {
    if (!recording) {
      recording = true;
      showHUD = false;
      saveGif('haneul_autoWink_10s', 10);
      setTimeout(() => { recording = false; }, 10000);
    }
  }
}

function setEye(state, frames) { 
  eyeState = state; 
  eyeTimer = frames; 
}

function resetBothWinkCountdown() { 
  bothWinkCountdown = int(random(60, 140)); 
}

function updatePupils(bob) {
  const headX = baseX + dragOffX;
  const headY = baseY + dragOffY + bob;

  const angL = atan2(mouseY - (headY + L_SCL.y), mouseX - (headX + L_SCL.x));
  const angR = atan2(mouseY - (headY + R_SCL.y), mouseX - (headX + R_SCL.x));

  lOffX = lerp(lOffX, cos(angL) * PUPIL_RX, 0.25);
  lOffY = lerp(lOffY, sin(angL) * PUPIL_RY, 0.25);
  rOffX = lerp(rOffX, cos(angR) * PUPIL_RX, 0.25);
  rOffY = lerp(rOffY, sin(angR) * PUPIL_RY, 0.25);
}

function drawCharacter() {
  const hair = color(58, 45, 40);
  const skin = color(255, 224, 210);
  const blush = color(255, 160, 175, 160);
  const lip = color(195, 60, 100);

  noStroke();

  let sway = sin(radians((t*18)%360)) * 4;

  fill(hair);
  ellipse(0, 15, 250, 260);
  ellipse(-65 + sway*0.6, 70, 90, 120);
  ellipse(65 + sway*0.6, 70, 90, 120);

  fill(skin);
  ellipse(0, -15, 188, 204);
  ellipse(-78, -10, 26, 34);
  ellipse(78, -10, 26, 34);

  fill(hair);
  if (longBangs) arc(0, -62, 240, 140, PI, TWO_PI, CHORD);
  else arc(0, -78, 220, 110, PI, TWO_PI, CHORD);

  noFill(); stroke(35, 28, 26); strokeWeight(4);
  arc(-35, -45, 54, 20, PI, TWO_PI);
  arc(35, -45, 54, 20, PI, TWO_PI);

  drawEyes();

  noFill(); stroke(190,150,135); strokeWeight(2);
  arc(0, -4, 18, 9, 0, PI);

  noStroke(); fill(blush);
  ellipse(-38, 6, 26, 18);
  ellipse(38, 6, 26, 18);

  drawMouth(lip);

  noStroke(); 
  fill(skin); rect(-12, 78, 24, 26, 6);

  fill(235,120,150);
  rect(-95, 96, 190, 54, 16);

  fill(255);
  for (let y = 104; y < 142; y += 12) {
    let wave = sin(radians((t*12 + y*3) % 360)) * 3;
    rect(-93 + wave, y, 186, 6, 3);
  }

  if (showSparkles) {
    let dx = sin(radians((t*20)%360)) * 10;
    let dy = cos(radians((t*20)%360)) * 6;
    sparkle(-185 + dx, -130 + dy, 14);
    sparkle(185 + dx, -130 + dy, 18);
    sparkle(210 + dx, 85 + dy, 12);
    sparkle(-195 + dx, 75 + dy, 12);
    sparkle(-220 + dx, -20 + dy, 16);
    sparkle(220 + dx, -20 + dy, 16);
  }
}

function drawEyes() {
  const lcx = L_SCL.x, lcy = L_SCL.y;
  const rcx = R_SCL.x, rcy = R_SCL.y;

  if (eyeState === 1) {
    noFill(); stroke(35); strokeWeight(4);
    line(lcx-22, lcy, lcx+22, lcy);
    line(rcx-22, rcy, rcx+22, rcy);
    return;
  }
  if (eyeState === 2) {
    noFill(); stroke(35); strokeWeight(4);
    line(lcx-22, lcy-6, lcx+10, lcy);
    line(lcx-22, lcy+6, lcx+10, lcy);
    noStroke(); fill(255); ellipse(rcx, rcy, 44, 30);
    drawPupil('R');
    return;
  }
  if (eyeState === 3) {
    noFill(); stroke(35); strokeWeight(4);
    line(rcx-10, rcy, rcx+22, rcy-6);
    line(rcx-10, rcy, rcx+22, rcy+6);
    noStroke(); fill(255); ellipse(lcx, lcy, 44, 30);
    drawPupil('L');
    return;
  }
  if (eyeState === 4) {
    noFill(); stroke(35); strokeWeight(4);
    line(lcx-22, lcy-6, lcx+10, lcy);
    line(lcx-22, lcy+6, lcx+10, lcy);
    line(rcx-10, rcy, rcx+22, rcy-6);
    line(rcx-10, rcy, rcx+22, rcy+6);
    return;
  }

  noStroke(); fill(255);
  ellipse(lcx, lcy, 44, 30);
  ellipse(rcx, rcy, 44, 30);
  drawPupil('B');
}

function drawPupil(which) {
  fill(25);
  if (which === 'L' || which === 'B') ellipse(L_SCL.x + lOffX, L_SCL.y + lOffY, 14, 14);
  if (which === 'R' || which === 'B') ellipse(R_SCL.x + rOffX, R_SCL.y + rOffY, 14, 14);
}

function drawMouth(lip) {
  if (faceMode === 1) {
    fill(lip); arc(0, 36, 96, 46, 0, PI, CHORD);
  } else if (faceMode === 2) {
    fill(lip); ellipse(0, 38, 26, 32);
    fill(255,180,200); ellipse(0, 42, 10, 12);
  } else if (faceMode === 3) {
    noFill(); stroke(lip); strokeWeight(4); arc(0, 44, 60, 18, 0, PI); 
    noStroke();
  } else {
    noStroke(); fill(lip); rect(-16, 30, 32, 22, 4);
  }
}

function sparkle(cx, cy, s) {
  push(); translate(cx, cy);
  fill(255,210,60); noStroke();
  triangle(0,-s, -s*0.7,0, s*0.7,0);
  triangle(0, s, -s*0.7,0, s*0.7,0);
  triangle(-s,0, 0,-s*0.7, 0,s*0.7);
  triangle(s,0, 0,-s*0.7, 0,s*0.7);
  pop();
}

function drawHUD() {
  if (!showHUD || recording) return;
  push();
  noStroke(); fill(0,80); rect(8,8,240,145,8);
  fill(255); textSize(12); textLeading(16);
  text(
    "Mouse: drag, click=0ㅁ<\n" +
    "1: smile  2: O  3: closed  4: 'ㅁ'\n" +
    "B: bangs  S: sparkles  G: bg\n" +
    "C: shirt  ↑/↓: head bob\n" +
    "D: demo(10s)  R: GIF(10s)\n" +
    "Auto >< wink enabled", 16, 24
  );
  pop();
}

function runDemoTimeline() {
  let e = frameCount - demoStartFrame;
  if (e === 0) { faceMode = 1; setEye(0, 8); }
  if (e === 6) setEye(1, 2);
  if (e === 10) { faceMode = 4; setEye(2, 8); }
  if (e === 20) { faceMode = 4; setEye(3, 8); }
  if (e === 30) faceMode = 3;
  if (e === 40) longBangs = !longBangs;
  if (e === 50) longBangs = !longBangs;
  if (e === 55) shirtMode = 1;
  if (e === 62) shirtMode = 2;
  if (e === 70) shirtMode = 0;
  if (e === 85) headBobA = 12;
  if (e === 92) headBobA = 6;
  if (e === 95) { faceMode = 1; setEye(4, 6); }
  if (e > 100) {
    demoMode = false;
    longBangs = true; faceMode = 1; shirtMode = 0; headBobA = 6;
    eyeState = 0; eyeTimer = 0; resetBothWinkCountdown();
  }
}


