"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import type { ButtonHTMLAttributes, ReactNode } from "react"

type Props = {
  children: ReactNode
  href?: string
  className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

const fragmentShader = `
  precision mediump float;

  uniform vec2 iResolution;
  uniform float iTime;

  float random(vec2 pos) {
    return fract(sin(dot(pos, vec2(12.9898, 78.233))) * 43758.5453);
  }

  float noise(vec2 pos) {
    vec2 i = floor(pos);
    vec2 f = fract(pos);
    float a = random(i + vec2(0.0, 0.0));
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 pos) {
    float v = 0.0;
    float a = 0.5;
    vec2 shift = vec2(20.0);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < 8; i++) {
      v += a * noise(pos);
      pos = rot * pos * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main(void) {
    vec2 uv = (gl_FragCoord.xy - 0.5 * iResolution.xy) / iResolution.y;
    uv *= 0.4;

    vec2 q = vec2(
      fbm(uv + 0.20 * iTime),
      fbm(uv + vec2(5.0, 1.0))
    );
    vec2 r = vec2(
      fbm(uv + 3.0 * q + vec2(1.2, 3.2) + 0.15 * iTime),
      fbm(uv + 3.0 * q + vec2(8.8, 2.8) + 0.15 * iTime)
    );

    float f = fbm(uv + r);

    vec3 goldBase = vec3(1.0, 0.8, 0.3);
    vec3 goldMid = vec3(1.0, 0.84, 0.4);
    vec3 amber = vec3(0.85, 0.6, 0.2);

    vec3 color = mix(amber, goldMid, clamp((f * f) * 4.0, 0.0, 1.0));
    color = mix(color, goldBase, clamp(length(q) * 0.6, 0.0, 1.0));
    color = mix(color, vec3(1.0, 0.92, 0.6), clamp(length(r.x), 0.0, 0.12));
    color = color * (0.8 + 0.2 * (f * f * f + 0.6 * f * f + 0.6 * f));

    gl_FragColor = vec4(color, 1.0);
  }
`

export default function ShaderButton({
  children,
  href,
  className = "",
  ...props
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || !canvasRef.current || !containerRef.current) return

    let animationId: number
    let gl: WebGLRenderingContext | null = null
    let program: WebGLProgram | null = null
    let time = 0

    const canvas = canvasRef.current
    const container = containerRef.current
    const ratio = window.devicePixelRatio || 1

    const resize = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width * ratio
      canvas.height = rect.height * ratio
      canvas.style.width = rect.width + "px"
      canvas.style.height = rect.height + "px"
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height)
    }

    gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false })
    if (!gl) return

    const vertexShaderSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `

    const createShader = (type: number, source: string) => {
      const shader = gl!.createShader(type)!
      gl!.shaderSource(shader, source)
      gl!.compileShader(shader)
      return shader
    }

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource)
    const fragShader = createShader(gl.FRAGMENT_SHADER, fragmentShader)

    program = gl.createProgram()!
    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragShader)
    gl.linkProgram(program)
    gl.useProgram(program)

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)

    const positionLocation = gl.getAttribLocation(program, "position")
    gl.enableVertexAttribArray(positionLocation)
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

    const resolutionLocation = gl.getUniformLocation(program, "iResolution")
    const timeLocation = gl.getUniformLocation(program, "iTime")

    resize()
    window.addEventListener("resize", resize)

    const render = () => {
      time += 0.016
      gl!.uniform2f(resolutionLocation, canvas.width, canvas.height)
      gl!.uniform1f(timeLocation, time)
      gl!.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      animationId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
      if (gl && program) {
        gl.deleteProgram(program)
      }
    }
  }, [mounted])

  const baseClasses = `
    gold-button-shader
    display
    relative
    inline-flex
    min-h-11
    items-center
    justify-center
    rounded-xl
    px-6
    text-center
    text-sm
    uppercase
    transition
    cursor-pointer
    touch-manipulation
    select-none
    overflow-hidden
    ${className}
  `

  const content = (
    <div ref={containerRef} className={baseClasses}>
      {mounted && <canvas ref={canvasRef} className="shader-canvas" />}
      <span className="shader-button-text">{children}</span>
    </div>
  )

  if (href)
    return (
      <Link href={href} style={{ textDecoration: "none" }}>
        {content}
      </Link>
    )

  return (
    <button {...props} style={{ padding: 0, border: "none", background: "none" }}>
      {content}
    </button>
  )
}
