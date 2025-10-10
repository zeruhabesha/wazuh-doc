"use client"

import type React from "react"

import { useState } from "react"
import { X, Maximize2, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ExpandableImageProps {
  src: string
  alt: string
  caption?: string
  className?: string
}

export function ExpandableImage({ src, alt, caption, className = "" }: ExpandableImageProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && isExpanded) {
      setIsExpanded(false)
    }
  }

  return (
    <>
      {/* Normal view with expand button */}
      <div className={`relative group ${className}`}>
        <div className="relative overflow-hidden rounded-lg border-2 border-dashed border-border bg-muted">
          <img src={src || "/placeholder.svg"} alt={alt} className="w-full h-auto" />

          {/* Expand button overlay */}
          <button
            onClick={() => setIsExpanded(true)}
            className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"
            aria-label="Expand image"
          >
            <div className="bg-primary text-primary-foreground rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform">
              <Maximize2 className="w-6 h-6" />
            </div>
          </button>
        </div>

        {caption && <p className="text-sm text-muted-foreground mt-2 text-center">{caption}</p>}
      </div>

      {/* Expanded modal view */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsExpanded(false)}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
        >
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full"
            onClick={() => setIsExpanded(false)}
            aria-label="Close expanded image"
          >
            <X className="w-6 h-6" />
          </Button>

          {/* Collapse button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-16 text-white hover:bg-white/20 rounded-full"
            onClick={() => setIsExpanded(false)}
            aria-label="Minimize image"
          >
            <Minimize2 className="w-6 h-6" />
          </Button>

          {/* Expanded image */}
          <div
            className="relative max-w-7xl max-h-[90vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={src || "/placeholder.svg"}
              alt={alt}
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg"
            />
            {caption && <p className="text-white text-center mt-4 text-lg">{caption}</p>}
          </div>
        </div>
      )}
    </>
  )
}
