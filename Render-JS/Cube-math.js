

const lerp = (x, y, a) => x * (1 - a) + y * a;

function CubeCords(CubePos, CamPos, CamRad, fov, ress) {
    const {X, Y, Z} = {X:CubePos.x-CamPos.x, Y:CubePos.y-CamPos.y, Z:CubePos.z-CamPos.z}
    let cords = {a:[0,0,0,0], b:[0,0,0,0]}
    for (let i = 0; i < 8; i++) {
        if (i <= 3) {
            const A = {X:Math.round(Math.sin((i+0.5)*Math.PI/2))/2+X, Y:Math.round(Math.cos((i+0.5)*Math.PI/2))/2+Y, Z:Z+0.5}
            //console.log(A)
            const lat = Math.atan2(A.Z,Math.sqrt(A.X**2 + A.Y**2))
            const lon = Math.atan2(A.Y,A.X)
            //cords.a[i%4] = {X:Math.round(((lon*(180/Math.PI)-0)/fov)*ress.X)+(ress.X/2), Y:Math.round(((lat*(180/Math.PI)-0)/fov)*ress.X)+(ress.Y/2)}
            cords.a[i%4] = A
            //console.log(`X radian: ${lon}, ress: ${ress.X}, out: ${cords.a[i%4].X}`)
        }else{
            const A = {X:Math.round(Math.sin((i+0.5)*Math.PI/2))/2+X, Y:Math.round(Math.cos((i+0.5)*Math.PI/2))/2+Y, Z:Z-0.5}
            const lat = Math.atan2(A.Z,Math.sqrt(A.X**2 + A.Y**2))
            const lon = Math.atan2(A.Y,A.X)
            //cords.b[i%4] = {X:Math.round(((lon*(180/Math.PI)-0)/fov)*ress.X)+(ress.X/2), Y:Math.round(((lat*(180/Math.PI)-0)/fov)*ress.X)+(ress.Y/2)}
            cords.b[i%4] = A
        }
    }
    //console.log(cords)
    return cords
}

function ToLon(X,Y) {
    return Math.atan2(Y,X)
}
function ToLat(X,Y,Z) {
    return Math.atan2(Z,Math.sqrt(X**2 + Y**2))
}

function ToScreenCords(X,Y,Z,fov,ress,CamRad) {
    const lon = (ToLon(X,Y)+CamRad.x)*Math.cos(ToLat(X,Y,Z))
    const lat = (ToLat(X,Y,Z)+CamRad.y)
    return {X:(((lon*(180/Math.PI)-0)/fov)*ress.X)+(ress.X/2), Y:(((lat*(180/Math.PI)-0)/fov)*ress.X)+(ress.Y/2)}
}

function ThreeDLerp(A,B,C,D,X,Y) {
    let data = {}
    data.X = lerp(lerp(A.X, B.X, X),lerp(C.X, D.X, X), Y)
    data.Y = lerp(lerp(A.Y, B.Y, X),lerp(C.Y, D.Y, X), Y)
    data.Z = lerp(lerp(A.Z, B.Z, X),lerp(C.Z, D.Z, X), Y)
    return data
}






function CubeLines(Cords, Canvas, CamPos, CamRad, fov, ress, CubeInfo, SubDivide) {
    let AvgCords = {
        X:(Cords.a[0].X+Cords.a[2].X+Cords.b[1].X+Cords.b[3].X)/4,
        Y:(Cords.a[0].Y+Cords.a[2].Y+Cords.b[1].Y+Cords.b[3].Y)/4,
        Z:(Cords.a[0].Z+Cords.a[2].Z+Cords.b[1].Z+Cords.b[3].Z)/4
    }
    //console.log(AvgCords)
    //Canvas.beginPath();
    //const Center = ToScreenCords(AvgCords.X,AvgCords.Y,AvgCords.Z, fov, ress,CamRad)
    //Canvas.arc(Center.X, Center.Y, 2, 0, 2 * Math.PI);
    //Canvas.fill();
    
    Canvas.beginPath()
    Canvas.strokeStyle = CubeInfo.Color
    const Neighbors = CubeInfo.Neighbors
    let Faces = [Neighbors.XM,Neighbors.YP,Neighbors.XP,Neighbors.YM]
    //console.log(Faces)
    for (let i = 0; i < 4; i++) {
        const points = [Cords.a[(i+1)%4], Cords.a[i], Cords.b[(i+1)%4], Cords.b[i]]

        const FaceAvg = {
            X:(points[0].X+points[1].X+points[2].X+points[3].X)/4,
            Y:(points[0].Y+points[1].Y+points[2].Y+points[3].Y)/4,
            Z:(points[0].Z+points[1].Z+points[2].Z+points[3].Z)/4
        }
        //Canvas.beginPath();
        //const Center = ToScreenCords(FaceAvg.X,FaceAvg.Y,FaceAvg.Z, fov, ress)
        //Canvas.arc(Center.X, Center.Y, 2, 0, 2 * Math.PI);
        //Canvas.fill();
        //console.log(AvgCords, FaceAvg, CamPos)
        const FacingTemp =((Math.atan2(-FaceAvg.Y + AvgCords.Y, -FaceAvg.X+AvgCords.X) -  Math.atan2(-FaceAvg.Y, -FaceAvg.X))*(180/Math.PI)+450)%360
        const FacingCam = FacingTemp > 180
        //console.log(FacingCam, FacingTemp)
        if (Faces[i] & FacingCam){
            //console.log((i+1)%4)
            const temp = ToScreenCords(points[1].X,points[1].Y,points[1].Z,fov,ress,CamRad)
            Canvas.moveTo(temp.X, temp.Y);
            
            for (let i = 0; i < SubDivide; i++) {
                const ii = i/(SubDivide-1)
                const SubDivition = ThreeDLerp(points[0],points[1],points[2],points[3],ii,0)
                    const {X,Y,Z} = SubDivition
                    const SceenCords = ToScreenCords(X,Y,Z,fov,ress,CamRad)
                    Canvas.moveTo(SceenCords.X, SceenCords.Y);
                for (let j = 0; j < SubDivide; j++) {
                    let jj = j/(SubDivide-1)
                    let SubDivition = ThreeDLerp(points[0],points[1],points[2],points[3],ii,jj)
                    let {X,Y,Z} = SubDivition
                    let SceenCords = ToScreenCords(X,Y,Z,fov,ress,CamRad)
                    Canvas.lineTo(SceenCords.X, SceenCords.Y);
                    if ( i >0){
                        let iii = (i-1)/(SubDivide-1)
                        SubDivition = ThreeDLerp(points[0],points[1],points[2],points[3],iii,jj)
                        let {X,Y,Z} = SubDivition
                        let SceenCordsTwo = ToScreenCords(X,Y,Z,fov,ress,CamRad)
                        Canvas.lineTo(SceenCordsTwo.X, SceenCordsTwo.Y);
                        //lerp(lerp(points[1].X,points[3].X, ii), lerp(points[0].X,points[2].X, ii), jj)
                    }
                    Canvas.moveTo(SceenCords.X, SceenCords.Y);
                }
            }
            Canvas.stroke();
            Canvas.closePath()
        }
    }

}



export { CubeCords, CubeLines };