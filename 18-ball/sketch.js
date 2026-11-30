// Ball OOP
class Ball {
  constructor(x, y){
    this.x = x;
    this.y = y;
    this.dx = random(-5, 5);
    this.dy = random(-5, 5);
    this.radius = random(15, 40);
    this.r  = random(225);
    this.g  = random(225);
    this.b  = random(225);
  }
  display(){
    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.radius*2);
  }

  move(){
    this.x += this.dx;
    this.y += this.dy;

    if (this.x > width + this.radius){
      this.x = 0 - this.radius;
    }
    if (this.x < -this.radius){
      this.x = width + this.radius;
    }

    if (this.height > height + this.radius){
      this.y = 0 - this.radius;
    }
    if (this.y < -this.radius){
      this.y = height + this.radius;
    }
  }
  bounceOff(otherBall){
    let redisum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);
    if (redisum >= distanceApart){
      let tempX = this.dx;
      let tempY = this.dy;
      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempX;
      otherBall.dy = tempY;
      
      
      // this.r = 225;
      // this.g = 0;
      // this.b = 0;
      // otherBall.r = 225;
      // otherBall.g = 0;
      // otherBall.b = 0;

    }
  }


}
let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
  for(let theBall of ballArray){
    theBall.move();
    for (let otherBall of ballArray){
      if (theBall !== otherBall){
        theBall.bounceOff(otherBall);

      }
    }
    theBall.display();
  }
}

function mousePressed(){
  let someball = new Ball (mouseX, mouseY);
  ballArray.push(someball);

}