import { useRef, useEffect } from "react";

const Canvas = (props: any) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const {draw, ...rest} = props

    useEffect(() => {
        const canvas = canvasRef.current
        if(!canvas) return;
        const context = canvas.getContext('2d')
        if (!context) return

        let frameCount = 0
        let animationFrameId: number

        const render = () => {
            frameCount++
            draw(context, frameCount)
            animationFrameId = window.requestAnimationFrame(render)
        }
        render()
        
        return () => {
            window.cancelAnimationFrame(animationFrameId)
        }
    }, [draw])

    return <canvas ref={canvasRef} {...rest}/>
}
export default Canvas;