// Lista działających imion
const femaleNames=[
"anna","ania","ola","kasia","magda","maria","julka","julia",
"zuzia","zofia","amelia","natalia","oliwia","maja","lena",
"karolina","paulina","klaudia","aleksandra","monika","wiktoria"
];

// Sprawdzenie blokady
if(localStorage.getItem("blocked")==="true") showBlocked()

// Normalizacja imion
function normalize(t){
return t.toLowerCase().replace(/[ąćęłńóśźż]/g,c=>"acelnoszz"["ąćęłńóśźż".indexOf(c)])
}

// Hasło startowe
function checkName(){
let val=normalize(nameInput.value.trim())
if(femaleNames.includes(val)){
lock.classList.add("hidden")
snakeScreen.classList.remove("hidden")
}else alert("Złe hasło")
}

// --------------------------------
// SNAKE
let ctx=game.getContext("2d")
let snake,food,scoreVal,dx,dy,loop

function startGame(){
clearInterval(loop)
snake=[{x:10,y:10}]
food=randomFood()
dx=1;dy=0
scoreVal=0
score.innerText="Punkty: 0"
loop=setInterval(draw,200) // wolniejsze
}

function setDir(x,y){
if(x===-dx && y===-dy) return
dx=x
dy=y
}

document.addEventListener("keydown",e=>{
if(e.key==="ArrowUp") setDir(0,-1)
if(e.key==="ArrowDown") setDir(0,1)
if(e.key==="ArrowLeft") setDir(-1,0)
if(e.key==="ArrowRight") setDir(1,0)
})

function randomFood(){
return{
x:Math.floor(Math.random()*15),
y:Math.floor(Math.random()*15)
}
}

function draw(){
ctx.fillStyle="black"
ctx.fillRect(0,0,300,300)

let head={x:(snake[0].x+dx+15)%15,y:(snake[0].y+dy+15)%15}

if(snake.some(s=>s.x===head.x&&s.y===head.y)){
clearInterval(loop)
alert("Game Over")
return
}

snake.unshift(head)

if(head.x===food.x && head.y===food.y){
scoreVal++
score.innerText="Punkty: "+scoreVal
food=randomFood()
if(scoreVal>=4){
clearInterval(loop)
snakeScreen.classList.add("hidden")
question.classList.remove("hidden")
return
}
}else snake.pop()

ctx.fillStyle="lime"
snake.forEach(s=>ctx.fillRect(s.x*20,s.y*20,18,18))

ctx.fillStyle="red"
ctx.fillRect(food.x*20,food.y*20,18,18)
}

// --------------------------------
// Wybór dnia/miesiąca
for(let i=1;i<=31;i++) day.innerHTML+=`<option>${String(i).padStart(2,"0")}</option>`
for(let i=1;i<=12;i++) month.innerHTML+=`<option>${String(i).padStart(2,"0")}</option>`

function checkDate(){
if(day.value==="03"&&month.value==="05"){
question.classList.add("hidden")
showWin()
}else{
localStorage.setItem("blocked","true")
showBlocked()
}
}

// --------------------------------
// Wygrana i token
function generateToken(){
return "TK-"+Math.random().toString(36).substring(2,10).toUpperCase()
}

function showWin(){
let token=generateToken()
tokenText.innerText=token
win.classList.remove("hidden")
}

// --------------------------------
// BLOKADA
function showBlocked(){
document.body.innerHTML=""
blocked.classList.remove("hidden")
document.body.appendChild(blocked)
}

// --------------------------------
// PANEL ADMINA
function openAdmin(){adminPanel.classList.toggle("hidden")}

function loginAdmin(){
if(adminPass.value==="7432"){
adminInside.classList.remove("hidden")
loadTokens()
}else alert("Złe hasło")
}

function saveToken(){
let t=tokenInput.value.trim()
if(!t) return
let arr=JSON.parse(localStorage.getItem("tokens")||"[]")
arr.push(t)
localStorage.setItem("tokens",JSON.stringify(arr))
tokenInput.value=""
loadTokens()
}

function loadTokens(){
let arr=JSON.parse(localStorage.getItem("tokens")||"[]")
tokenList.innerHTML=""
arr.forEach(t=>{
let li=document.createElement("li")
li.innerText=t
tokenList.appendChild(li)
})
  }
