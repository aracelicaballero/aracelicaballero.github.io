function setup() {
  createCanvas(600, 600);
}

function draw() {
  let coloraleator=random()
  let x = 100 * noise(0.005 * frameCount);
  let y = 100 * noise(0.005 * frameCount + 10000);
let r1 =random (0,15);
let r2 =random (0,200);
  frameRate(100);
  background(80-r1, 145-r2, 113-r1);
  ellipse(300,300,200,250)
  fill(138-r2, 34, 66)
  ellipse(260,270,60,30)
  fill(224, 192, 153-r1)
  ellipse(340,270,60,30)
  fill(80-r1, 126, 143)
  arc(300,350,100,40,0,PI)
  triangle(320,340,300,300,280,340)
  fill(224-r2, 192, 153)

}
