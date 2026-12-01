function setup() {
  createCanvas(600, 600);
}

function draw() {

  let canvipetit=sin(frameCount*0.05)*8;
  let canvimitja=sin(frameCount*0.05)*15;
  let canvigran=sin(frameCount*0.05)*50;
  let canvimoltgran=sin(frameCount*0.05)*127;
  print(canvipetit)
  
  background(80, 145, 113+canvimoltgran);
  ellipse(300-canvimitja,300,200,250)
  fill(138, 34, 66)
  ellipse(260,270-canvigran,60,30)
  fill(224, 192, 153)
  ellipse(340+canvipetit,270,60,30)
  fill(80, 126, 143)
  arc(300,350,100,40+canvimoltgran,0,PI)
  triangle(320,340,300-canvipetit,300,280,340)
  fill(224, 192, 153)
}
