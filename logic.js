alert("  ╰──╮  💙‿💚‿💛‿💓‿୨♡୧‿💓‿💛‿💚‿💙  ╭──╯\n\n\n\n\n   ❤️≽^• ˕ • ྀི≼𝕲𝖊𝖙 𝕽𝖊𝖆𝖉𝖞 𝕱𝖔𝖗 𝕿𝖎𝖈 𝕿𝖆𝖈 𝕿𝖔𝖊 𝕲𝖆𝖒𝖊!≽^• ˕ • ྀི≼❤️\n\n\n\n                            ៳ₐ𝑑ₑ ⱼᵤ𝑠𝑡 𝑓ₒᵣ 𝑦ₒᵤ 𝑏𝑦 ₐᵣⱼᵤ𝑛 ᵣₑ𝑑𝑑𝑦");
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector(".new-game"); 
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let scoreX = 0, scoreO = 0, gameOver = false;
let computerDelay = 200;  
const winPattern = [[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
];

const setBoxes = (dis, text="") => boxes.forEach(b => { 
  b.disabled = dis; 
  b.innerText = text; 
});

const resetBoard = () => { 
  gameOver=false; 
  setBoxes(false,""); 
  msgContainer.classList.add("hide"); 
};

const newGame = () => { 
  scoreX=scoreO=0; 
  resetBoard(); 
  console.log("New Game Started!"); 
};

const showResult = (txt) => { 
  gameOver=true; 
  msg.innerText=txt; 
  msgContainer.classList.remove("hide"); 
  setBoxes(true); 
  console.log(txt,`Score → X:${scoreX}, O:${scoreO}`);
};

const checkWinnerBoard = (bd,p) => winPattern.some(pat => pat.every(i=>bd[i]===p));
const checkWinner = (p) => checkWinnerBoard([...boxes].map(b=>b.innerText), p);

const computeBestMove = (board) => {
  const minimax = (bd, depth, isMax) => {
    if (checkWinnerBoard(bd,"O")) return 10-depth;
    if (checkWinnerBoard(bd,"X")) return depth-10;
    if (bd.every(c=>c!=="")) return 0;

    let best = isMax? -Infinity:Infinity;
    for (let i=0;i<9;i++) if(!bd[i]){
      bd[i] = isMax?"O":"X";
      let score = minimax(bd, depth+1, !isMax);
      bd[i] = "";
      best = isMax? Math.max(best,score):Math.min(best,score);
    }
    return best;
  };

  let move=-1,bestScore=-Infinity;
  for(let i=0;i<9;i++) if(!board[i]){
    board[i]="O";
    let score=minimax(board,0,false);
    board[i]="";
    if(score>bestScore){bestScore=score; move=i;}
  }
  return move;
};

boxes.forEach((box)=>box.addEventListener("click",()=>{
  if(gameOver||box.innerText) return;
  box.innerText="X"; 
  box.disabled=true;

  if(checkWinner("X")) {
    scoreX++;
    return showResult("🎉 You Won!");
  }
  if([...boxes].every(b=>b.innerText)) return showResult("🤝 It's a Draw!");
  
  setTimeout(computerMove, computerDelay);
}));

const computerMove = () => {
  let board = [...boxes].map(b => b.innerText);
  let idx;

  if (Math.random() < 0.25) {
    let empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
    idx = empty[Math.floor(Math.random()*empty.length)];
  } else {
    idx = computeBestMove(board);
  }

  if (idx < 0) return;
  boxes[idx].innerText="O"; 
  boxes[idx].disabled=true;

  if (checkWinner("O")) {
    scoreO++;
    return showResult("😢 You Lost!");
  }
  if ([...boxes].every(b=>b.innerText)) showResult("🤝 It's a Draw!");
};
newGameBtn.addEventListener("click", newGame);
resetBtn.addEventListener("click", resetBoard);