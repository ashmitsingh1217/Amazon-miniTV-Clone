let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#newgame");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn = document.querySelector("#turn-status");
let scroll = document.querySelector(".Scroll-to-top");

//audio 
let win = document.querySelector("#win");
let clickBox = document.querySelector("#click");
let draw = document.querySelector("#draw");
let button = document.querySelector("#button");

// mode popup
let modePopup = document.querySelector("#modePopup");
let humanBtn = document.querySelector("#humanVsHuman");
let computerBtn = document.querySelector("#humanVsComputer");

let gameMode = "human";
let turnO = true; //player X, player O
let count = 0; //to track draw

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
]

humanBtn.addEventListener("click", () => {
    gameMode = "human";
    modePopup.classList.remove("active")
    resetGame();
});

computerBtn.addEventListener("click", () => {
    gameMode = "computer";
    modePopup.classList.remove("active");
    resetGame();
});

const resetGame = () => {
    turnO = true;
    count = 0;
    turn.innerText = "O's Turn";
    enableBoxes();
    msgContainer.classList.add("hide");
    button.currentTime = 0;
    button.play();
};

//main click logic for both modes here in boxes
boxes.forEach((box)=>{
    // box.addEventListener("click", () => {
    //     clickBox.currentTime = 0;
    //     clickBox.play();
    //     if(turnO){
    //         box.innerText = "O";
    //         turnO = false;
    //         box.classList.add("o");
    //     }
    //     else{
    //         box.innerText = "X";
    //         turnO = true;
    //         box.classList.add("x");
    //     }
    //     box.disabled = true;
    //     count++;

    //     let isWinner = checkWinner();
    //     if (count === 9 && !isWinner) {
    //         gameDraw();
    //     }
    //    });

    box.addEventListener("click", () => {
    if(box.innerText !== "" || !msgContainer.classList.contains("hide"))
        return;
    if(gameMode === "human"){
        playHumanTurn(box);
    }else if(gameMode === "computer"){
        playHumanTurn(box);
        if(count < 9){
            setTimeout(playComputerTurn,500);
        }
    }
   });
});

const playHumanTurn = (box) => {
    if(box.innerText !== "") return;

    clickBox.currentTime = 0;
    clickBox.play();

    if(turnO){
        box.innerText = "O";
        box.classList.add("o");
    }else {
        box.innerText = "X";
        box.classList.add("x");
    }

    box.disabled =true;
    turnO = !turnO;
    count++;

    let isWinner = checkWinner();
    if(count === 9 && !isWinner) gameDraw();
    if(count < 9 && !isWinner){
        turn.innerText = turnO ? "O's Turn" : "X's Turn";
    }
};

const playComputerTurn = () => {
    if(!msgContainer.classList.contains("hide"))
        return;

    let emptyBoxes = Array.from(boxes).filter(box => box.innerText === "");
    if(emptyBoxes.length === 0) return;

    let randomBox = emptyBoxes[Math.floor(Math.random()*emptyBoxes.length)];
    playHumanTurn(randomBox);
};

const gameDraw = () => {
  msg.innerText = `Game was Draw :(`;
  newGameBtn.innerText = `Try Again!`;
  msgContainer.classList.remove("hide");
  draw.currentTime = 0;
  draw.play();
  disableBoxes();
};

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("x");
        box.classList.remove("o");
    }
};

const showWinner = (winner) =>{
    msg.innerText = "Congratulation's, Winner is " + winner;
    msgContainer.classList.remove("hide");
    win.currentTime = 0;
    win.play();
    disableBoxes();
};


const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val !="" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
                return true;
            }
        }
    }
};



newGameBtn.addEventListener("click", () => {
    modePopup.classList.add("active");
    button.currentTime = 0;
    button.play();
});
resetBtn.addEventListener("click", () => {
    modePopup.classList.add("active");
    button.currentTime = 0;
    button.play();
});

scroll.addEventListener("click", () => {
    clickBox.currentTime = 0;
    clickBox.play();
});


//task to be implemented...
//1. x and o turn text on screen ---> DONE...
//2. human vs human and human vs computer option ---> DoONE...
//3. draw condition ---> DONE...
//4. add sound to elements on screen ---> DONE...
//5. add differnet colors to x and o ---> DONE...
//6. edit background video and text ---> DONE...
