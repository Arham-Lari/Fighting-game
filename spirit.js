class Spirit{
    constructor({position,velocity={x:0,y:0},width,height,lastkey='',attackBox}){
        this.position = position;
        this.velocity = velocity;
        this.width = width;
        this.height = height;
        this.gravity = 0.5;
        this.lastkey = lastkey;
        this.attackBox = {
            width:attackBox.width,
            height:attackBox.height
        }
    }

    draw(){
        ctx.fillStyle="red";
        ctx.fillRect(this.position.x,this.position.y,this.width,this.height);  

        ctx.fillStyle = "Green";
        ctx.fillRect(this.position.x,this.position.y,this.attackBox.width,this.attackBox.height)
    }

    collision(villan){
       
        if(this.position.x + this.attackBox.width >= villan.position.x && this.position.x + this.attackBox.width <= villan.position.x + villan.width ){
            console.log("collision detected")
        }
    }

    update(){
        this.draw();
        this.position.y += this.velocity.y;
        this.position.x += this.velocity.x;

        if(this.position.y + this.height + this.velocity.y >= canvas.height){
            this.velocity.y = 0;
            this.position.y = canvas.height - this.height;
        }else{
            this.velocity.y += this.gravity;
        }
   }
}
