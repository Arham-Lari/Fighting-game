const key ={
    a:{
        ispressed:false,
    },
    d:{
        ispressed:false,
    },
    w:{
        ispressed:false,
    },
    s:{
        ispressed:false,
    },
    ArrowRight:{
        ispressed:false,
    },
    ArrowUp:{
        ispressed:false,
    },
    ArrowDown:{
        ispressed:false,
    },
    ArrowLeft:{
        ispressed:false,
    }

}

window.addEventListener("keydown",(event)=>{
    switch(event.key){
        case 'a':{
            key.a.ispressed = true;
            player.lastkey = 'a'
            break;
        }
        case 's':{
            key.s.ispressed = true;
            player.lastkey = 's';
            break;
        }

        case 'd':{
            key.d.ispressed = true;
            player.lastkey = 'd'
            break;
        }

        case 'w':{
            key.w.ispressed = true;
            player.lastkey = 'w';
            break;
        }

        case 'ArrowRight':{
            key.ArrowRight.ispressed = true; 
            enemy.lastkey = "ArrowRight"
            break;
        }

        case 'ArrowLeft':{
            key.ArrowLeft.ispressed = true; 
            enemy.lastkey = "ArrowLeft"
            break;
        }
        case 'ArrowUp':{
            key.ArrowUp.ispressed = true; 
            enemy.lastkey = "ArrowUp"
            break;
        }
        case 'ArrowDown':{
            key.ArrowDown.ispressed = true; 
            enemy.lastkey = "ArrowDown"
            break;
        }

    }
})

window.addEventListener("keyup",(event)=>{
    switch(event.key){
        case 'a':{
            key.a.ispressed = false;
            break;
        }
        case 's':{
            key.s.ispressed = false;
            break;
        }

        case 'd':{
            key.d.ispressed = false;
            break;
        }

        case 'w':{
            key.w.ispressed = false;
            break;
        }

        case 'ArrowRight':{
            key.ArrowRight.ispressed = false; 
            break;
        }

        case 'ArrowLeft':{
            key.ArrowLeft.ispressed = false; 
            break;
        }
        case 'ArrowUp':{
            key.ArrowUp.ispressed = false; 
            break;
        }
        case 'ArrowDown':{
            key.ArrowDown.ispressed = false; 
            break;
        }

    }
})

function player_movement(){

    player.velocity.x = 0; 
    if(key.a.ispressed && player.lastkey == 'a') 
{
        player.velocity.x = -5;

    }else if(key.d.ispressed && player.lastkey =='d' ){
        player.velocity.x = 5;
    }

    if(key.w.ispressed && player.lastkey == 'w' && player.position.y == (canvas.height - player.height)){
        player.velocity.y = -15;
    }else if(key.s.ispressed && player.lastkey == 's' && player.position.y != (canvas.height - player.height) ){
        player.velocity.y = 10;
    }
    
}


function enemy_movement(){

    enemy.velocity.x = 0;

    if(key.ArrowRight.ispressed && enemy.lastkey == "ArrowRight"){
        enemy.velocity.x = 5;
    }
    else if(key.ArrowLeft.ispressed && enemy.lastkey == "ArrowLeft"){
        enemy.velocity.x = -5;
    }

    if(key.ArrowDown.ispressed && enemy.lastkey == "ArrowDown"){
        enemy.velocity.y = 10;
    }
    else if(key.ArrowUp.ispressed && enemy.lastkey == "ArrowUp"){
        enemy.velocity.y = -15
    }
}
