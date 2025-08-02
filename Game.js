let gameseq = [];
let userseq = [];
let btns = ["yellow", "red", "purple", "green"];
let start = false;
let level = 0;
let h2 = document.querySelector("h3");

document.addEventListener("keypress", function () {
    if (!start) {
        start = true;
        levelup();
    }
});

function levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;
    
    let radidx = Math.floor(Math.random() * 4); // 4 buttons
    let randcolor = btns[radidx];
    let randbtn = document.querySelector(`.${randcolor}`);
    
    gameseq.push(randcolor);
    btnflash(randbtn);
}

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 300);
}

function btnpress() {
    let btn = this;
    userflash(btn);
    
    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    
    check(userseq.length - 1);
}

function check(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        h2.innerText = "Game is over! Press any key to restart.";
        document.body.classList.add("game-over");

        setTimeout(() => {
            document.body.classList.remove("game-over");
        }, 200);

        reset();
    }
}

function reset() {
    level = 0;
    gameseq = [];
    userseq = [];
    start = false;
}

let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}
