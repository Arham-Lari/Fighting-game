const canvas = document.querySelector("canvas");


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

const ppos={
    x:40,
    y:canvas.height
}


const player = new Spirit({
    position:ppos,
    velocity:{
        y:10,
        x:0,
    },
    width:30,
    height:60,
    attackBox:{
        width:80,
        height:20
    }
})

const enemy = new Spirit({
    position:{
        x:500,
        y:canvas.height
    },
    velocity:{
        y:10,
        x:0
    },
    width:30,
    height:60,
    attackBox:{
        width : -80,
        height : 20
    }
})


function anime(){
    requestAnimationFrame(anime);
    ctx.fillStyle = "black";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    player_movement();
    enemy_movement();

    player.update();
    enemy.update();

    player.collision(enemy);
}

anime();
