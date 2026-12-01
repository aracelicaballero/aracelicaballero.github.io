let mic;

function setup() {
  createCanvas(400, 400);

  mic = new p5.AudioIn();
  mic.start();
}

function draw() {
  background(80, 145, 113);

  let vol = mic.getLevel();
  let h = map(vol, 0, 0.05, 0, 40);
  h = constrain(h, 0, 40);

  fill(224, 192, 153);
  ellipse(200, 200, 200, 250);

  fill(138, 34, 66);
  ellipse(160, 170, 60, 30);

  ellipse(240, 170, 60, 30);

  fill(80, 126, 143);
  arc(200, 250, 100, 40 + h, 0, PI);

  fill(224, 192, 153);
  triangle(220, 240, 200, 200, 180, 240);
}
