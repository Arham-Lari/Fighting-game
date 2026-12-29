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
    width:30,
    height:60
})

console.log(player)

player.draw();
