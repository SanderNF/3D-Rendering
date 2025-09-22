import { DrawCubes } from './Render-JS/Main-Render.js';
let c = document.getElementById("3D");
let ctx = c.getContext("2d");
const Cubes = [[[0, 0], [0, 0]], [[0, 0], [0, 0]]]
let CamPos = {x:-10, y:3, z:-0}
let CamRad = {x:0, y:0}
let {w, a, s, d, left, up, right, down} = {w:0,a:0,s:0,d:0,left:0,up:0,right:0,down:0}
let MovementSpeed = 2
let TurnSpeed = 1
let Move = {}

function CheckNeighbors(X,Y,Z) {
    let data = {}
    try{
        const test = Cubes[X+1][Y][Z].Type 
        data.XP = true
    }catch{
        data.XP = false
    }
    try{
        const test = Cubes[X-1][Y][Z].Type 
        data.XM = true
    }catch{
        data.XM = false
    }

    try{
        const test = Cubes[X][Y+1][Z].Type 
        data.YP = true
    }catch{
        data.YP = false
    }
    try{
        const test = Cubes[X][Y-1][Z].Type 
        data.YM = true
    }catch{
        data.YM = false
    }

    try{
        const test = Cubes[X][Y][Z+1].Type 
        data.ZP = true
    }catch{
        data.ZP = false
    }
    try{
        const test = Cubes[X][Y][Z-1].Type 
        data.ZM = true
    }catch{
        data.ZM = false
    }
    return data
}

for (let Z = 0; Z < Cubes.length; Z++) {
    const CubesZ = Cubes[Z];
    for (let X = 0; X < CubesZ.length; X++) {
        const CubesX = CubesZ[X];
        for (let Y = 0; Y < CubesX.length; Y++) {
            const CubesY = CubesX[Y];
            Cubes[Z][X][Y] = {
                Color:`#${Math.round(Math.random()*99)}${Math.round(Math.random()*99)}${Math.round(Math.random()*99)}`,
                Neighbors: CheckNeighbors(X,Y,Z)
            }
        }
    }
}
console.log(Cubes)



console.log('initiation complete')
function GameTick() {
    DrawCubes(Cubes, CamPos, CamRad, ctx, {X:1920, Y:1080})
    Move = {
      X:(Math.cos(CamRad.x)*(w+s)+Math.sin(CamRad.x)*(a+d)),
      Y:(-Math.sin(CamRad.x)*(w+s)+Math.cos(CamRad.x)*(a+d))
    }
    CamPos.x += Move.X/100
    CamPos.y += Move.Y/100
    CamRad.x = (CamRad.x+(left+right)/100)%(Math.PI*2)
    CamRad.y = (CamRad.y+(up+down)/100)%(Math.PI*2)
    //console.log(w,a,s,d)
}










document.addEventListener("keydown", (event) => {
  const keyName = event.key;
  //console.log(keyName)

  if (keyName === "w") {
    w = MovementSpeed
    return;
  }
  if (keyName === "a") {
    a = -MovementSpeed
    return;
  }
  if (keyName === "s") {
    s = -MovementSpeed
    return;
  }
  if (keyName === "d") {
    d = MovementSpeed
    return;
  }

  if (keyName === "ArrowLeft") {
    left = TurnSpeed
    return;
  }
  if (keyName === "ArrowUp") {
    up = TurnSpeed
    return;
  }
  if (keyName === "ArrowRight") {
    right = -TurnSpeed
    return;
  }
  if (keyName === "ArrowDown") {
    down = -TurnSpeed
    return;
  }
});

document.addEventListener("keyup", (event) => {
  const keyName = event.key;

  // As the user releases the Ctrl key, the key is no longer active,
  // so event.ctrlKey is false.
  if (keyName === "w") {
    w = 0
    return;
  }
  if (keyName === "a") {
    a = 0
    return;
  }
  if (keyName === "s") {
    s = 0
    return;
  }
  if (keyName === "d") {
    d = 0
    return;
  }
  
  if (keyName === "ArrowLeft") {
    left = 0
    return;
  }
  if (keyName === "ArrowUp") {
    up = 0
    return;
  }
  if (keyName === "ArrowRight") {
    right = 0
    return;
  }
  if (keyName === "ArrowDown") {
    down = 0
    return;
  }
});


setInterval(GameTick, 10)