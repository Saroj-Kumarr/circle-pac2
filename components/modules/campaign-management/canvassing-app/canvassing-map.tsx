"use client"

import { useEffect, useRef } from "react"

interface CanvassingMapProps {
  interactive?: boolean
}

export function CanvassingMap({ interactive = false }: CanvassingMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const resizeCanvas = () => {
      const parent = canvas.parentElement
      if (parent) {
        canvas.width = parent.clientWidth
        canvas.height = parent.clientHeight
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Draw map
    const drawMap = () => {
      if (!ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw background
      ctx.fillStyle = "#f3f4f6"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw streets
      drawStreets(ctx, canvas.width, canvas.height)

      // Draw houses
      drawHouses(ctx, canvas.width, canvas.height)

      // Draw route
      drawRoute(ctx, canvas.width, canvas.height)

      // Draw current location if interactive
      if (interactive) {
        drawCurrentLocation(ctx, canvas.width, canvas.height)
      }
    }

    drawMap()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [interactive])

  return (
    <div className="relative w-full h-full bg-muted rounded-md overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
      {interactive && (
        <div className="absolute bottom-2 right-2 bg-white p-2 rounded-md shadow-md text-xs">
          <div className="flex items-center mb-1">
            <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
            <span>Current Location</span>
          </div>
          <div className="flex items-center mb-1">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center mb-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></div>
            <span>Next Stop</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-gray-400 mr-1"></div>
            <span>Pending</span>
          </div>
        </div>
      )}
    </div>
  )
}

// Helper functions to draw map elements
function drawStreets(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.strokeStyle = "#d1d5db"
  ctx.lineWidth = 8

  // Horizontal streets
  for (let y = height * 0.2; y < height; y += height * 0.25) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }

  // Vertical streets
  for (let x = width * 0.2; x < width; x += width * 0.25) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }

  // Street names
  ctx.fillStyle = "#6b7280"
  ctx.font = "10px Arial"
  ctx.textAlign = "center"

  // Horizontal street names
  ctx.fillText("Main Street", width / 2, height * 0.2 - 5)
  ctx.fillText("Oak Avenue", width / 2, height * 0.45 - 5)
  ctx.fillText("Pine Street", width / 2, height * 0.7 - 5)
  ctx.fillText("Cedar Lane", width / 2, height * 0.95 - 5)

  // Vertical street names
  ctx.save()
  ctx.translate(width * 0.2 - 5, height / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText("1st Avenue", 0, 0)
  ctx.restore()

  ctx.save()
  ctx.translate(width * 0.45 - 5, height / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText("2nd Avenue", 0, 0)
  ctx.restore()

  ctx.save()
  ctx.translate(width * 0.7 - 5, height / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText("3rd Avenue", 0, 0)
  ctx.restore()

  ctx.save()
  ctx.translate(width * 0.95 - 5, height / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText("4th Avenue", 0, 0)
  ctx.restore()
}

function drawHouses(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const blockSize = { w: width * 0.25, h: height * 0.25 }

  // Define house positions within each block
  const housePositions = [
    { x: 0.05, y: 0.05 },
    { x: 0.05, y: 0.15 },
    { x: 0.15, y: 0.05 },
    { x: 0.15, y: 0.15 },
  ]

  // Define house statuses (0: pending, 1: completed, 2: next)
  const houseStatuses = [
    [1, 1, 1, 0],
    [1, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [1, 1, 0, 0],
    [1, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]

  // Set next house
  houseStatuses[1][1] = 2

  // Draw houses in each block
  for (let blockY = 0; blockY < 3; blockY++) {
    for (let blockX = 0; blockX < 3; blockX++) {
      const blockStartX = blockX * blockSize.w
      const blockStartY = blockY * blockSize.h

      housePositions.forEach((pos, idx) => {
        const houseX = blockStartX + pos.x * blockSize.w
        const houseY = blockStartY + pos.y * blockSize.h
        const status = houseStatuses[blockY * 3 + blockX][idx]

        drawHouse(ctx, houseX, houseY, status)
      })
    }
  }
}

function drawHouse(ctx: CanvasRenderingContext2D, x: number, y: number, status: number) {
  const size = 15

  // House color based on status
  if (status === 0) {
    ctx.fillStyle = "#9ca3af" // Gray for pending
  } else if (status === 1) {
    ctx.fillStyle = "#10b981" // Green for completed
  } else if (status === 2) {
    ctx.fillStyle = "#f59e0b" // Yellow for next
  }

  // Draw house body
  ctx.fillRect(x, y, size, size)

  // Draw roof
  ctx.beginPath()
  ctx.moveTo(x - 2, y)
  ctx.lineTo(x + size / 2, y - 8)
  ctx.lineTo(x + size + 2, y)
  ctx.closePath()
  ctx.fill()
}

function drawRoute(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.strokeStyle = "#3b82f6" // Blue
  ctx.lineWidth = 3
  ctx.setLineDash([5, 3])

  // Sample route path
  ctx.beginPath()
  ctx.moveTo(width * 0.1, height * 0.1)
  ctx.lineTo(width * 0.1, height * 0.3)
  ctx.lineTo(width * 0.3, height * 0.3)
  ctx.lineTo(width * 0.3, height * 0.1)
  ctx.lineTo(width * 0.5, height * 0.1)
  ctx.lineTo(width * 0.5, height * 0.3)
  ctx.stroke()

  ctx.setLineDash([])
}

function drawCurrentLocation(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const x = width * 0.3
  const y = height * 0.3

  // Draw pulsing circle
  ctx.beginPath()
  ctx.arc(x, y, 8, 0, Math.PI * 2)
  ctx.fillStyle = "rgba(59, 130, 246, 0.3)" // Light blue
  ctx.fill()

  ctx.beginPath()
  ctx.arc(x, y, 4, 0, Math.PI * 2)
  ctx.fillStyle = "#3b82f6" // Blue
  ctx.fill()
}
