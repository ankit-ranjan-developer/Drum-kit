var btn = document.querySelectorAll(".drum");

for(var i = 0; i < btn.length; i++)
{
    btn[i].addEventListener("click", function(){
        var btnClick = this.innerHTML;
        makeSound(btnClick);
        buttonAnimation(btnClick);
    });
}

document.addEventListener("keydown", function(event)
{
    keyClick = event.key;
    makeSound(keyClick);
    buttonAnimation(keyClick);
});


function makeSound(key)
{
    switch(key)
    {
        case "w":
        var audio = new Audio("./sounds/crash.mp3"); // use audio for all.
        audio.play();
        break;

        case "a":
        var audio = new Audio("./sounds/kick-bass.mp3"); // use audio for all.
        audio.play();
        break;

        case "s":
        var audio = new Audio("./sounds/snare.mp3"); // use audio for all.
        audio.play();
        break;

        case "d":
        var audio = new Audio("./sounds/tom-1.mp3"); // use audio for all.
        audio.play();
        break;

        case "j":
        var audio = new Audio("./sounds/tom-2.mp3"); // use audio for all.
        audio.play();
        break;

        case "k":
        var audio = new Audio("./sounds/tom-3.mp3"); // use audio for all.
        audio.play();
        break;

        case "l":
        var audio = new Audio("./sounds/tom-4.mp3"); // use audio for all.
        audio.play();
        break;

        default: console.log(key);
    }
}

// Adding Animations

function buttonAnimation(currentKey)
{
    var activeKey = document.querySelector("." + currentKey);
    activeKey.classList.add("pressed");
    setTimeout(function(){
        activeKey.classList.remove("pressed");
    },100);
}