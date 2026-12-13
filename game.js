let player1 = document.querySelector("#player1");
let player2 = document.querySelector("#player2");
let puck = document.getElementById("puck");
let player1Left = 1;
let player1Right = 1;
let player2Left = 1;
let player2Right = 1;
let leftRightMultiplier = 5;

document.addEventListener("keydown", (event) => {
    let svgRectPlayer1 = event.target.children[0].children[0].children[0];
    let svgRectPlayer2 = event.target.children[0].children[0].children[1];
    let pos1 = svgRectPlayer1.getBoundingClientRect();
    let pos2 = svgRectPlayer2.getBoundingClientRect();

    //console.log(pos);
    if (event.key.toLowerCase() === 'a') {
        if (pos1.left > 25) {
            svgRectPlayer1.setAttribute("transform", `translate(${-1 * player1Left} ${0})`);
            player1Left += leftRightMultiplier;
            player1Right -= leftRightMultiplier;
        }
    }
    if (event.key.toLowerCase() === 'd') {
        if (pos1.right < 400) {
            svgRectPlayer1.setAttribute("transform", `translate(${1 * player1Right} ${0})`);
            player1Right += leftRightMultiplier;
            player1Left -= leftRightMultiplier;
        }
    }

    if (event.key === 'ArrowLeft') {
        if (pos2.left > 25) {
            svgRectPlayer2.setAttribute("transform", `translate(${-1 * player2Left} ${0})`);
            player2Left += leftRightMultiplier;
            player2Right -= leftRightMultiplier;
        }
    }
    if (event.key === 'ArrowRight') {
        if (pos2.right < 400) {
            svgRectPlayer2.setAttribute("transform", `translate(${1 * player2Right} ${0})`);
            player2Right += leftRightMultiplier;
            player2Left -= leftRightMultiplier;
        }
    }
})