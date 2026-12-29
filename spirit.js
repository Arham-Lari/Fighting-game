class Spirit{
    constructor({position,velocity={x:0,y:0},width,height}){
        this.position = position;
        this.velocity = velocity;
        this.height = height;
        this.width = width;
        this.height = height;
        this.gravity = 0.2;
    }

    draw(){
        ctx.fillStyle="red";
        ctx.fillRect(this.position.x,this.position.y,this.width,this.height);  
    }

    update(){
      this.draw();
      this.position.y += this.velocity.y;
      this.position.x += this.velocity.x;

        if(this.position.y + this.height + this.velocity.y >= canvas.height){
            this.velocity.y = 0;
        }else{
            this.velocity.y += this.gravity;
        }
    }
}
