function setup() {
  createCanvas(600, 600);
}
// mouseX=300; mouseY=300
function draw() {
  background(80, 145, 113);
  text("mouseX: "+mouseX,20,20)
  text("mouseY: "+mouseX,20,40)
  ellipse(mouseX,mouseY,200,250)
  fill(138, 34, 66)
  ellipse(mouseX-60,mouseY-30,60,30)
  fill(224, 192, 153)
  ellipse(mouseX+40,mouseY-30,60,30)
  fill(80-mouseX, 126-mouseY, 143)
  arc(mouseX,mouseY+50,100,40,0,PI)
  triangle(mouseX+20,mouseY+40,mouseX,mouseY,mouseX-20,mouseY+40)
  fill(224, 192, 153)
}
