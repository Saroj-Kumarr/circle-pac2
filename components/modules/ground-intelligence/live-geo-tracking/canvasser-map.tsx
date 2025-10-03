"use client"
import { useState } from "react"
import { Navigation, Plus, Minus } from "lucide-react"
import type { Canvasser, GeoFence } from "./geo-tracking-data"
import { Button } from "@/components/ui/button"

type CanvasserMapProps = {
  canvassers: Canvasser[]
  geofences: GeoFence[]
  mapType: string
}

export function CanvasserMap({ canvassers, geofences, mapType }: CanvasserMapProps) {
  const [zoom, setZoom] = useState(1)
  const [center, setCenter] = useState({ x: 50, y: 50 })

  const handleZoomIn = () => {
    if (zoom < 1.5) setZoom(zoom + 0.1)
  }

  const handleZoomOut = () => {
    if (zoom > 0.8) setZoom(zoom - 0.1)
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-b-lg">
      {/* Interactive map background */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-in-out"
        style={{
          transform: `scale(${zoom}) translate(${(50 - center.x) / zoom}%, ${(50 - center.y) / zoom}%)`,
          transformOrigin: "center",
        }}
      >
        <img
          src={mapType === "satellite" ? "/delhi-satellite-map.png" : "/delhi-street-map.png"}
          alt="Delhi Map"
          className="h-full w-full object-cover"
        />

        {/* Geo-fences */}
        {geofences.map((fence) => (
          <div
            key={fence.id}
            className="absolute rounded-full border-2 border-dashed border-blue-500 bg-blue-500/10"
            style={{
              left: `${fence.position.x}%`,
              top: `${fence.position.y}%`,
              width: `${fence.radius * 2}px`,
              height: `${fence.radius * 2}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-6 whitespace-nowrap rounded bg-white px-2 py-1 text-xs font-medium shadow">
              {fence.name}
            </div>
          </div>
        ))}

        {/* Canvassers */}
        {canvassers.map((canvasser) => (
          <div
            key={canvasser.id}
            className="absolute flex flex-col items-center"
            style={{
              left: `${canvasser.position.x}%`,
              top: `${canvasser.position.y}%`,
              transform: "translate(-50%, -50%)",
              zIndex: canvasser.status === "online" ? 10 : 5,
            }}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white ${
                canvasser.status === "online" ? "bg-green-500" : "bg-gray-400"
              } shadow-lg`}
            >
              <img src={canvasser.avatar || "/placeholder.svg"} alt={canvasser.name} className="h-8 w-8 rounded-full" />
            </div>
            <div className="mt-1 rounded bg-white px-2 py-1 text-xs font-medium shadow">{canvasser.name}</div>
          </div>
        ))}
      </div>

      {/* Map controls */}
      <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
        <Button
          size="icon"
          variant="secondary"
          className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-gray-100"
          onClick={handleZoomIn}
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          className="h-8 w-8 rounded-full bg-white shadow-md hover:bg-gray-100"
          onClick={handleZoomOut}
        >
          <Minus className="h-4 w-4" />
        </Button>
      </div>

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 rounded-md bg-white/90 p-2 shadow-md">
        <div className="text-xs font-medium">Map Legend</div>
        <div className="mt-1 space-y-1">
          <div className="flex items-center text-xs">
            <div className="mr-1 h-3 w-3 rounded-full bg-green-500"></div>
            <span>Online Agent</span>
          </div>
          <div className="flex items-center text-xs">
            <div className="mr-1 h-3 w-3 rounded-full bg-gray-400"></div>
            <span>Offline Agent</span>
          </div>
          <div className="flex items-center text-xs">
            <div className="mr-1 h-3 w-3 rounded-full border border-dashed border-blue-500 bg-blue-500/10"></div>
            <span>Geo-fence</span>
          </div>
        </div>
      </div>

      {/* Compass */}
      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md">
        <Navigation className="h-6 w-6 text-gray-600" />
      </div>
    </div>
  )
}
