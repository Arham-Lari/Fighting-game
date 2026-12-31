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
            playe.lastkey = 's';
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
