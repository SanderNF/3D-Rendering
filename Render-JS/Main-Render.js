import { CubeCords, CubeLines } from './Cube-math.js';

function DrawCubes(Cubes, CamPos, CamRad, canvas, ress) {
    canvas.clearRect(0,0,ress.X,ress.Y)
    for (let Z = 0; Z < Cubes.length; Z++) {
        const CubesZ = Cubes[Z];
        for (let X = 0; X < CubesZ.length; X++) {
            const CubesX = CubesZ[X];
            for (let Y = 0; Y < CubesZ.length; Y++) {
                const CubesY = CubesX[Y];
                const Cords = CubeCords({x:X, y:Y, z:Z}, CamPos, CamRad, 90, ress)
                //console.log('Cords:', Cords)
                CubeLines(Cords, canvas, CamPos, CamRad, 120, ress, CubesY, 32)
                canvas.moveTo((ress.X)/2+5,(ress.Y)/2);
                canvas.lineTo((ress.X)/2-5,(ress.Y)/2);
                canvas.moveTo((ress.X)/2,(ress.Y)/2-5);
                canvas.lineTo((ress.X)/2,(ress.Y)/2+5);
                canvas.stroke();
            }
        }
    }
}




export { DrawCubes };