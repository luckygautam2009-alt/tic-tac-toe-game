let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#newgame-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let winSound = document.querySelector("#win-sound");

let turnO = true; 

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
    if(turnO){
    box.innerText = "O";
    box.classList.add("O");
    box.classList.remove("X");
    turnO = false;
}else{
    box.innerText = "X";
    box.classList.add("X");
    box.classList.remove("O");
    turnO = true;
}
        box.disabled = true;

        checkwinner();
    });
});

const resetGame = () => {
  turnO = true;
  enableboxes();
  winSound.pause();
  msgcontainer.classList.add("hide");
};

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("X");
        box.classList.remove("o");
    }
};

const showWinner = (winner)=>{
  msg.innerText = `Congratulations! Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableboxes();
  winSound.play();
};

const showDraw = () => {
  msg.innerText = "Game is Draw! Try Again.";
  msgcontainer.classList.remove("hide");
};

const checkwinner = ()=>{
    let isWinner = false;
    for(let pattern of winPatterns){
        let pos0 = boxes[pattern[0]].innerText;
        let pos1 = boxes[pattern[1]].innerText;
        let pos2 = boxes[pattern[2]].innerText;

        if(pos0 != "" && pos1 != "" && pos2 != ""){
            if(pos0 === pos1 && pos1 === pos2){
                showWinner(pos0);
                isWinner = true;
                return;
            }
        }
    }
    let count = 0;
    for(let box of boxes){
        if(box.innerText !== ""){
            count++;
        }
    }
    if(count === 9 && !isWinner){
        showDraw();
    }
};

newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);