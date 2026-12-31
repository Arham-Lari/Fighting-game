const canvas = document.querySelector("canvas");


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

const ppos={
    x:40,
    y:30
}


const player = new Spirit({
    position:ppos,
    velocity:{
        y:10,
        x:0,
    },
    width:30,
    height:60
})


function anime(){
    requestAnimationFrame(anime);
    ctx.fillStyle = "black";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    player_movement();

    player.update();
}

anime();
