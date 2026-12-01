"use client"

import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { Maximize2, Minimize2, Plus, Minus, X, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import 'leaflet/dist/leaflet.css'

// Custom Marker to match Barkada Style using the main logo
const barkadaMarker = typeof window !== 'undefined' ? L.icon({
  iconUrl: '/shared/logos/barkadalogo.svg',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
}) : null

// Ensures map fills container on resize/fullscreen toggle
function MapResizer() {
  const map = useMap()
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize()
    }, 100)
    return () => clearTimeout(timer)
  }, [map])
  return null
}

function LocationEvents({ setPosition }: { setPosition: (pos: [number, number]) => void }) {
  const map = useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng])
      map.flyTo(e.latlng, map.getZoom())
    },
  })
  return null
}

export default function MapComponent({ 
  position, 
  setPosition,
  zoom = 13 
}: { 
  position: [number, number], 
  setPosition: (pos: [number, number]) => void,
  zoom?: number 
}) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <>
      {/* Standard View */}
      <div className="w-full h-full relative group">
        <MapContainer 
          center={position} 
          zoom={zoom} 
          scrollWheelZoom={true}
          className="w-full h-full z-0"
          zoomControl={false}
          key="standard-map"
        >
                    <TileLayer
                      attribution='&copy; CARTO'
                      url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    />
          {barkadaMarker && <Marker position={position} icon={barkadaMarker} />}
          <LocationEvents setPosition={setPosition} />
          <MapResizer />
          
          {/* Zoom UI */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-[1000]">
             <div className="flex flex-col border-2 border-black shadow-lg overflow-hidden">
                 <MapZoomIn />
                 <MapZoomOut />
             </div>
             <button 
               type="button"
               onClick={() => setIsFullscreen(true)}
               className="w-10 h-10 bg-black text-white border-2 border-white/20 flex items-center justify-center hover:bg-[#D32F2F] transition-colors shadow-lg"
             >
               <Maximize2 size={18} />
             </button>
          </div>
        </MapContainer>
        {/* Crosshair Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-20 group-hover:opacity-50 transition-opacity">
           <div className="w-20 h-20 border border-black rounded-full flex items-center justify-center relative">
              <div className="w-full h-[1px] bg-black absolute" />
              <div className="h-full w-[1px] bg-black absolute" />
           </div>
        </div>
      </div>

      {/* Fullscreen Tactical View */}
      {typeof window !== 'undefined' && isFullscreen && require('react-dom').createPortal(
        <AnimatePresence>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-black/90 p-4 md:p-10 flex items-center justify-center backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full h-full bg-white border-4 border-black relative shadow-[30px_30px_0px_0px_rgba(211,47,47,0.3)] flex flex-col overflow-hidden"
              >
                {/* Header Bar */}
                <div className="bg-black text-white p-4 flex justify-between items-center">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#FFD54F] border-2 border-white text-black flex items-center justify-center rotate-3">
                         <MapPin size={16} strokeWidth={3} />
                      </div>
                      <div>
                         <p className="text-[8px] font-black tracking-widest uppercase opacity-60">Tactical Deployment</p>
                         <h4 className="text-sm font-[1000] uppercase italic">Precision Location Picker</h4>
                      </div>
                   </div>
                   <button 
                    onClick={() => setIsFullscreen(false)}
                    className="bg-[#D32F2F] px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
                   >
                     Exit Interface
                   </button>
                </div>

                <div className="flex-1 relative">
                  <MapContainer 
                    center={position} 
                    zoom={zoom} 
                    scrollWheelZoom={true}
                    className="w-full h-full z-0"
                    zoomControl={false}
                    key="fullscreen-map"
                  >
                    <TileLayer
                      attribution='&copy; CARTO'
                      url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    />
                    {barkadaMarker && <Marker position={position} icon={barkadaMarker} />}
                    <LocationEvents setPosition={setPosition} />
                    <MapResizer />
                    
                    {/* Zoom UI */}
                    <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-[1000]">
                       <div className="flex flex-col border-2 border-black shadow-lg overflow-hidden">
                           <MapZoomIn />
                           <MapZoomOut />
                       </div>
                       <button 
                         type="button"
                         onClick={() => setIsFullscreen(false)}
                         className="w-10 h-10 bg-black text-white border-2 border-white/20 flex items-center justify-center hover:bg-[#D32F2F] transition-colors shadow-lg"
                       >
                         <Minimize2 size={18} />
                       </button>
                    </div>
                  </MapContainer>
                  {/* Coordinates HUD */}
                  <div className="absolute top-6 left-6 z-[1000] bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_#000] pointer-events-none text-black">
                     <p className="text-[10px] font-black uppercase text-[#D32F2F]">Selected Lat/Long</p>
                     <p className="text-lg font-[1000] tracking-tighter text-black">{position[0].toFixed(6)}, {position[1].toFixed(6)}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}



function MapZoomIn() {
    const map = useMap()
    return (
        <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); map.zoomIn(); }}
            className="w-10 h-10 bg-white border-b-2 border-black flex items-center justify-center font-black hover:bg-[#FFD54F] transition-colors text-black"
        >
            <Plus size={18} strokeWidth={3} />
        </button>
    )
}

function MapZoomOut() {
    const map = useMap()
    return (
        <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); map.zoomOut(); }}
            className="w-10 h-10 bg-white flex items-center justify-center font-black hover:bg-[#FFD54F] transition-colors text-black"
        >
            <Minus size={18} strokeWidth={3} />
        </button>
    )
}
