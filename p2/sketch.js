function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(200, 225, 255);

  const hair = color(58, 45, 40);
  const skin = color(255, 224, 210);
  const blush = color(255, 160, 175, 160);
  const lip = color(195, 60, 100);

  noStroke();

  // back hair
  fill(hair);
  ellipse(300, 245, 250, 260);
  ellipse(235, 300, 90, 120);
  ellipse(365, 300, 90, 120);

  // face & ears
  fill(skin);
  ellipse(300, 225, 188, 204);
  ellipse(222, 230, 26, 34);
  ellipse(378, 230, 26, 34);

  // bangs
  fill(hair);
  arc(300, 178, 240, 140, PI, TWO_PI, CHORD);

  // eyebrows
  noFill();
  stroke(35, 28, 26);
  strokeWeight(4);
  arc(265, 195, 54, 20, PI, TWO_PI);
  arc(335, 195, 54, 20, PI, TWO_PI);

  // eyes
  noStroke();
  fill(255);
  ellipse(268, 210, 44, 30);
  ellipse(332, 210, 44, 30);
  fill(25);
  ellipse(278, 212, 14, 14);
  ellipse(322, 212, 14, 14);
  fill(255);
  ellipse(275, 208, 4, 4);
  ellipse(319, 208, 4, 4);

  // nose
  noFill();
  stroke(190, 150, 135);
  strokeWeight(2);
  arc(300, 236, 18, 9, 0, PI);

  // cheeks
  noStroke();
  fill(blush);
  ellipse(262, 246, 26, 18);
  ellipse(338, 246, 26, 18);

  // mouth
  fill(lip);
  arc(300, 276, 96, 46, 0, PI, CHORD);

  // neck & shirt
  fill(skin);
  rect(288, 318, 24, 26, 6);
  fill(235, 120, 150);
  rect(205, 336, 190, 54, 16);
  fill(255);
  for (let y = 344; y < 382; y += 12) {
    rect(207, y, 186, 6, 3);
  }

  // sparkles
  sparkle(115, 120, 14);
  sparkle(485, 120, 18);
  sparkle(515, 315, 12);
  sparkle(95, 305, 12);
}

function sparkle(cx, cy, s) {
  fill(255, 210, 60);
  noStroke();
  triangle(cx, cy - s, cx - s * 0.7, cy, cx + s * 0.7, cy);
  triangle(cx, cy + s, cx - s * 0.7, cy, cx + s * 0.7, cy);
  triangle(cx - s, cy, cx, cy - s * 0.7, cx, cy + s * 0.7);
  triangle(cx + s, cy, cx, cy - s * 0.7, cx, cy + s * 0.7);
}
