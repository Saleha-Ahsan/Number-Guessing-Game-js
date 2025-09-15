let randomNum = parseInt(Math.random()*100 + 1);

const userInput = document.querySelector("#guessField");
const submit = document.querySelector("#subt");
const startOver  = document.querySelector(".resultParas");
const guessSlot = document.querySelector(".guesses");
const remaining  = document.querySelector(".lastResult");
const lowOrHi  = document.querySelector(".lowOrHi");

const p = document.createElement("p");

let preGuess = [];
let numGuess = 1;
let playGame = true;

// if you are availabe to play game
if(playGame){
    submit.addEventListener('click', (e)=>{
        e.preventDefault();
        const guess = parseInt(userInput.value)
        console.log(guess);
        
        validateGuess(guess)
    })
}

// check value hai ya nai aur 1 sa 100 k beech hai?
function validateGuess(guess){
    if(isNaN(guess)){
        alert("please enter a valid number")
    }else if(guess<1){
         alert("please enter a number greater than 1")
    }else if(guess>100){
         alert("please enter a number lesser than 100")
    }else{
        preGuess.push(guess)
        if(numGuess === 11){
            displayGuess(guess);
            displayMessage(`game over ramdom number was ${randomNum}`);
            endGame();
        }else{
            displayGuess(guess);
            checkGuess(guess)
        }
    }
}

// val equal to random no or not low hai ya high hai
function checkGuess(guess){
    if(guess === randomNum){
        displayMessage(`you guessed it right`)
        endGame();
    }else if(guess < randomNum){
        displayMessage(`Number is too low`)
    }else if(guess > randomNum){
        displayMessage(`Number is too high`)
    }
}

// clean th inputs + gueses ko update kre ga
function displayGuess(guess){
    userInput.value = '';
    guessSlot.innerHTML += `${guess} `
    numGuess++;
    remaining.innerHTML= `${11-numGuess}`
}

// pass the msg in low or high
function displayMessage(message){
    lowOrHi.innerHTML= `<h2>${message}</h2>`
}

// ending and new game
function endGame(){
    userInput.value= '';
    userInput.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML =  `<h2 id="newGame" style="cursor:pointer;">Start new game</h2>`;
    startOver.appendChild(p);
    playGame = false;
    newGame();
}

function newGame(){
   const newGameBtn = document.querySelector('#newGame');
   newGameBtn.addEventListener( 'click', (e)=>{
    randomNum = parseInt(Math.random()*100 + 1);
    preGuess = [];
    numGuess = 1;
    guessSlot.innerHTML='';
    remaining.innerHTML= `${11-numGuess}`;
    userInput.removeAttribute('disabled');
    startOver.removeChild(p);
    playGame=true;
   })
}