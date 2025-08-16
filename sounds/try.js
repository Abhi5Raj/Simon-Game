function makeSound(randomChosenColor){
            switch(randomChosenColor){
            case red:
                // var audio = new Audio("./sounds/red.mp3");
                console.log("Red")
                // audio.play();
                break;
            case blue :
                // var audio = new Audio("./sounds/blue.mp3");
                console.log("Green")
                // audio.play();
                break;
            case "green" :
                // var audio = new Audio("./sounds/green.mp3");
                console.log("green");
                // audio.play();
                break;
                
            case "yellow" :
                // var audio = new Audio("./sounds/yellow.mp3");
                // audio.play();
                console.log("yellow");
                break;
            
            default:
                break;
            }};

makeSound(blue);