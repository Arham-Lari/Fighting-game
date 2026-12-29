class Spirit{
    constructor({position,velocity={x:0,y:0},width,height}){
        this.position = position;
        this.velocity = velocity;
        this.height = height;
        this.width = width;
        this.height = height;
    }

    draw(){
        ctx.fillStyle="red";
        ctx.fillRect(this.position.x,this.position.y,this.width,this.height);  
    }
}
