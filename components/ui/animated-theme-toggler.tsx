"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"

import { cn } from "@/lib/utils"

interface AnimatedThemeTogglerProps
  extends React.ComponentPropsWithoutRef<"button"> {
  duration?: number
}

export const AnimatedThemeToggler = React.forwardRef<
  HTMLButtonElement,
  AnimatedThemeTogglerProps
>(({ className, duration = 400, onClick, ...props }, forwardedRef) => {
  const [isDark, setIsDark] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }

    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = useCallback(async (e: React.MouseEvent<HTMLButtonElement>) => {
    // Get the button element (prefer internal ref, fallback to event target)
    const button = buttonRef.current || (e.currentTarget as HTMLButtonElement)
    if (!button) return

    const startViewTransition = (document as any).startViewTransition?.bind(
      document
    ) as undefined | ((cb: () => void) => { ready: Promise<void> })

    const doToggle = () => {
      const newTheme = !isDark
      setIsDark(newTheme)
      if (newTheme) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
      localStorage.setItem("theme", newTheme ? "dark" : "light")
    }

    if (startViewTransition) {
      await startViewTransition(() => {
        flushSync(doToggle)
      }).ready

      const { top, left, width, height } = button.getBoundingClientRect()
      const x = left + width / 2
      const y = top + height / 2
      const maxRadius = Math.hypot(
        Math.max(left, window.innerWidth - left),
        Math.max(top, window.innerHeight - top)
      )

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    } else {
      doToggle()
    }
  }, [isDark, duration])

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    toggleTheme(e)
    onClick?.(e)
  }, [toggleTheme, onClick])

  return (
    <button
      ref={(node) => {
        buttonRef.current = node
        if (typeof forwardedRef === "function") forwardedRef(node)
        else if (forwardedRef) (forwardedRef as React.MutableRefObject<HTMLButtonElement | null>).current = node
      }}
      onClick={handleClick}
      className={cn(className)}
      {...props}
    >
      {isDark ? <Sun /> : <Moon />}
      <span className="sr-only">Toggle theme</span>
    </button>
  )
})

AnimatedThemeToggler.displayName = "AnimatedThemeToggler"