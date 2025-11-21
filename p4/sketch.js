let headBobAmplitude = 8;  
let eyeBlinkSpeed = 0.15;  

function setup() {
  createCanvas(600, 400);
  frameRate(30);
}

function draw() {
  // 배경색 (핑크 → 노랑 부드럽게 변화)
  colorMode(RGB);
  let t = frameCount * 0.02;
  let c1 = color(255, 220, 230);   // 원래 배경
  let c2 = color(255, 245, 120);   // 노랑
  let amt = (sin(t) + 1) / 2;
  let bgCol = lerpColor(c1, c2, amt);
  background(bgCol);

  // 랜덤 반짝이 (추상 효과)
  noStroke();
  for (let i = 0; i < 15; i++) {
    let sx = random(width);
    let sy = random(height);
    fill(255, 255, 255, random(30, 80));
    ellipse(sx, sy, random(2, 5));
  }

  // 캐릭터 살짝 위아래로 들썩
  let bobOffset = sin(frameCount * 0.05) * headBobAmplitude;

  // ---- 여기서부터는 원래 캐릭터 도형 그대로 + 윤곽선 유지 ----
  push();
  translate(0, bobOffset);
  stroke(0);
  strokeWeight(2);

  // 얼굴
  fill(255, 170, 190);
  ellipse(300, 200, 220, 220);

  // 귀
  ellipse(200, 140, 40, 40);
  ellipse(400, 140, 40, 40);

  // 눈 (깜빡임: 높이만 애니메이션)
  let blink = (sin(frameCount * eyeBlinkSpeed) + 1) / 2;
  let eyeH = 35 * (0.4 + 0.6 * blink);

  fill(0);
  ellipse(260, 180, 30, eyeH);
  ellipse(340, 180, 30, eyeH);

  fill(255);
  ellipse(255, 175, 7, 7);
  ellipse(335, 175, 7, 7);

  // 코
  fill(90, 0, 90);
  ellipse(300, 210, 40, 30);

  // 앞니
  fill(255);
  rect(290, 240, 20, 15);

  // 입
  fill(150, 50, 70);
  triangle(270, 250, 330, 250, 300, 270);

  // 볼터치
  fill(255, 120, 150, 180);
  ellipse(230, 220, 40, 25);
  ellipse(370, 220, 40, 25);

  // 몸
  fill(255, 170, 190);
  ellipse(300, 370, 140, 100);

  fill(255);
  ellipse(300, 380, 80, 60);

  // 팔
  fill(255, 170, 190);
  ellipse(210, 330, 50, 50);
  ellipse(390, 330, 50, 50);

  // 손 + 막대기
  fill(180, 120, 60);
  ellipse(210, 320, 40, 40);
  rect(200, 280, 15, 40);

  // 머리 장식
  fill(240, 200, 120);
  ellipse(210, 270, 25, 25);

  pop();

  // ---- 하트 원 궤도 애니메이션 (크기 변화는 여기서) ----
  let heartRadiusX = 180;
  let heartRadiusY = 100;
  for (let k = 0; k < 5; k++) {
    let angle = t + (TWO_PI / 5) * k;
    let hx = 300 + cos(angle) * heartRadiusX;
    let hy = 200 + sin(angle) * heartRadiusY;

    push();
    translate(hx, hy);
    let s = 0.6 + 0.2 * sin(t + k); // 크기 변화
    scale(s);
    noStroke();
    fill(255, 100 + 30 * sin(t + k), 150, 200);
    beginShape();
    vertex(0, -5);
    bezierVertex(-15, -20, -30, 0, 0, 20);
    bezierVertex(30, 0, 15, -20, 0, -5);
    endShape(CLOSE);
    pop();
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    // p5.js 에서 gif 라이브러리 추가해야 동작함
    saveGif('luffy_anim', 10);
  }
}
