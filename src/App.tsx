import Canvas from "./components/Canvas"
import spaceShipImg from "./assets/spaceShip.png"
import { useEffect, useState } from "react"

const App = () => {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [position, setPosition] = useState({x: 100, y: 100})
  const [keys, setKeys] = useState({left: false, right: false, up: false, down: false})
  const [shoot, setShoot] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      let key = event.key.toUpperCase()
      if(key === "W"){
        setKeys((prev) => ({...prev, up: true}))
      }else if(key === "S"){
        setKeys((prev) => ({...prev, down: true}))
      }else if(key === "A"){
        setKeys((prev) => ({...prev, left: true}))
      }else if(key === "D"){
        setKeys((prev) => ({...prev, right: true}))
      }else if(key === " "){
        setShoot(false)
      }
    }
    const handleKeyUp = (event: KeyboardEvent) => {
      let key = event.key.toUpperCase()
      if(key === "W"){
        setKeys((prev) => ({...prev, up: false}))
      }else if(key === "S"){
        setKeys((prev) => ({...prev, down: false}))
      }else if(key === "A"){
        setKeys((prev) => ({...prev, left: false}))
      }else if(key === "D"){
        setKeys((prev) => ({...prev, right: false}))
      }else if(key === " "){
        setShoot(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return() => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  useEffect(() => {
    let animationId: number

    const updatePosition = () => {
      setPosition((prev) => {
        let newX = prev.x
        let newY = prev.y

        if(keys.up) newY -= 3
        if(keys.down) newY += 3
        if(keys.left) newX -= 3
        if(keys.right) newX += 3

        return{x: newX, y: newY}
      })
      animationId = requestAnimationFrame(updatePosition)
    }

    updatePosition()

    return() => {
      cancelAnimationFrame(animationId)
      console.log(shoot)
    }
  }, [keys, shoot])

  useEffect(() => {
    const img = new Image()
    img.src = spaceShipImg
    img.onload = () => {
      setImg(img)
    }
  }, [])

  const draw = (ctx: any, frameCount: number) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    if (img) {
      ctx.drawImage(img, position.x, position.y, 50, 50) 
    }
    ctx.fillStyle = 'purple'
    ctx.beginPath()
    ctx.arc(position.x, position.y, 20*Math.sin(frameCount*0.05)**2, 0, 2*Math.PI)
    ctx.fill()
  }

  return <Canvas draw={draw} />
}
export default App;