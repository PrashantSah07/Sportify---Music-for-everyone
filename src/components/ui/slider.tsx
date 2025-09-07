"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cn } from "@/lib/utils"

function Slider({
  className,
  value,
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  onValueChange?: (value: number[]) => void
}) {
  const [isHover, setIsHover] = React.useState(false)

  return (
    <SliderPrimitive.Root
      value={value}
      min={min}
      max={max}
      step={step}
      onValueChange={onValueChange}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={cn(
        "relative flex w-full items-center select-none touch-none cursor-pointer py-1",
        className
      )}
      {...props}
    >
      {/* Track */}
      <SliderPrimitive.Track className="relative grow h-1 rounded-full bg-[#4d4d4d]">
        <SliderPrimitive.Range
          className={cn(
            "absolute h-full rounded-full transition-colors",
            isHover ? "bg-green-500" : "bg-white"
          )}
        />
      </SliderPrimitive.Track>

      {/* Thumb */}
      <SliderPrimitive.Thumb
        className={cn(
          "block w-2 h-2 rounded-full shadow-lg transition-all",
          isHover ? "bg-white ring-2 ring-white" : ""
        )}
      />
    </SliderPrimitive.Root>
  )
}

export { Slider }
