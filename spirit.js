class Spirit{
    constructor({position,velocity={x:0,y:0},width,height,lastkey=''}){
        this.position = position;
        this.velocity = velocity;
        this.width = width;
        this.height = height;
        this.gravity = 0.5;
        this.lastkey = lastkey;
        this.attackBox = {
            width:40,
            height:20
        }
    }

    draw(){
        ctx.fillStyle="red";
        ctx.fillRect(this.position.x,this.position.y,this.width,this.height);  

        ctx.fillStyle = "Green";
        ctx.fillRect(this.position.x,this.position.y,this.attackBox.width,this.attackBox.height)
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
