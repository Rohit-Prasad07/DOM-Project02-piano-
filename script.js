let A = new Audio('1.mp3');
let B = new Audio('2.mp3');
let C = new Audio('3.mp3');
let D = new Audio('4.mp3');
let E = new Audio('5.mp3');
let F = new Audio('6.mp3');
let G = new Audio('7.mp3');
let H = new Audio('8.mp3');
let I = new Audio('9.mp3');
let J = new Audio('10.mp3');
let K = new Audio('11.mp3');
let L = new Audio('12.mp3');
let M = new Audio('13.mp3');
let N = new Audio('14.mp3');
let O = new Audio('15.mp3');
let P = new Audio('16.mp3');
let Q = new Audio('15.mp3');
let R = new Audio('16.mp3');
let S = new Audio('17.mp3');
let T = new Audio('18.mp3');
let U = new Audio('19.mp3');
let V = new Audio('20.mp3');
let W = new Audio('21.mp3');
let X = new Audio('22.mp3');
let Y = new Audio('23.mp3');
let Z = new Audio('24.mp3');

let SPACE = new Audio('26.mp3');
let SHIFT = new Audio('27.mp3');


let body =  document.body;
let h1 = document.querySelector('h1')
body.addEventListener('keydown' ,function(event){
    if (event.key === 'a' || event.key === 'A') {
    A.currentTime = 0;
    A.play();
    h1.innerText = "A";
}
else if (event.key === 'b' || event.key === 'B') {
    B.currentTime = 0;
    B.play();
    h1.innerText = "B";
}
else if (event.key === 'c' || event.key === 'C') {
    C.currentTime = 0;
    C.play();
    h1.innerText = "C";
}
else if (event.key === 'd' || event.key === 'D') {
    D.currentTime = 0;
    D.play();
    h1.innerText = "D";
}
else if (event.key === 'e' || event.key === 'E') {
    E.currentTime = 0;
    E.play();
    h1.innerText = "E";
}
else if (event.key === 'f' || event.key === 'F') {
    F.currentTime = 0;
    F.play();
    h1.innerText = "F";
}
else if (event.key === 'g' || event.key === 'G') {
    G.currentTime = 0;
    G.play();
    h1.innerText = "G";
}
else if (event.key === 'h' || event.key === 'H') {
    H.currentTime = 0;
    H.play();
    h1.innerText = "H";
}
else if (event.key === 'i' || event.key === 'I') {
    I.currentTime = 0;
    I.play();
    h1.innerText = "I";
}
else if (event.key === 'j' || event.key === 'J') {
    J.currentTime = 0;
    J.play();
    h1.innerText = "J";
}
else if (event.key === 'k' || event.key === 'K') {
    K.currentTime = 0;
    K.play();
    h1.innerText = "K";
}
else if (event.key === 'l' || event.key === 'L') {
    L.currentTime = 0;
    L.play();
    h1.innerText = "L";
}
else if (event.key === 'm' || event.key === 'M') {
    M.currentTime = 0;
    M.play();
    h1.innerText = "M";
}
else if (event.key === 'n' || event.key === 'N') {
    N.currentTime = 0;
    N.play();
    h1.innerText = "N";
}
else if (event.key === 'o' || event.key === 'O') {
    O.currentTime = 0;
    O.play();
    h1.innerText = "O";
}
else if (event.key === 'p' || event.key === 'P') {
    P.currentTime = 0;
    P.play();
    h1.innerText = "P";
}
else if (event.key === 'q' || event.key === 'Q') {
    Q.currentTime = 0;
    Q.play();
    h1.innerText = "Q";
}
else if (event.key === 'r' || event.key === 'R') {
    R.currentTime = 0;
    R.play();
    h1.innerText = "R";
}
else if (event.key === 's' || event.key === 'S') {
    S.currentTime = 0;
    S.play();
    h1.innerText = "S";
}
else if (event.key === 't' || event.key === 'T') {
    T.currentTime = 0;
    T.play();
    h1.innerText = "T";
}
else if (event.key === 'u' || event.key === 'U') {
    U.currentTime = 0;
    U.play();
    h1.innerText = "U";
}
else if (event.key === 'v' || event.key === 'V') {
    V.currentTime = 0;
    V.play();
    h1.innerText = "V";
}
else if (event.key === 'w' || event.key === 'W') {
    W.currentTime = 0;
    W.play();
    h1.innerText = "W";
}
else if (event.key === 'x' || event.key === 'X') {
    X.currentTime = 0;
    X.play();
    h1.innerText = "X";
}
else if (event.key === 'y' || event.key === 'Y') {
    Y.currentTime = 0;
    Y.play();
    h1.innerText = "Y";
}
else if (event.key === 'z' || event.key === 'Z') {
    Z.currentTime = 0;
    Z.play();
    h1.innerText = "Z";
}
else if (event.key === ' ') {
    SPACE.currentTime = 0;
    SPACE.play();
    h1.innerText = "SPACE";
}
else if (event.key === 'Shift') {
    SHIFT.currentTime = 0;
    SHIFT.play();
    h1.innerText = "SHIFT";
}

})