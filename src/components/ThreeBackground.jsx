import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas   = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 4

    // ── Particle galaxy ────────────────────────────
    const N   = 3000
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const sz  = new Float32Array(N)

    for (let i = 0; i < N; i++) {
      const r     = Math.random() * 10 + 1
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      const t = Math.random()
      if (t < 0.5) {
        col[i * 3] = 0.83; col[i * 3 + 1] = 0.66; col[i * 3 + 2] = 0.32 // gold
      } else if (t < 0.8) {
        col[i * 3] = 0.20; col[i * 3 + 1] = 0.50; col[i * 3 + 2] = 1.00 // blue
      } else {
        col[i * 3] = 0.90; col[i * 3 + 1] = 0.90; col[i * 3 + 2] = 1.00 // white
      }
      sz[i] = Math.random() * 0.8 + 0.2
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('color',    new THREE.BufferAttribute(col, 3))
    geo.setAttribute('size',     new THREE.BufferAttribute(sz,  1))

    const mat       = new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.75, sizeAttenuation: true })
    const particles = new THREE.Points(geo, mat)
    scene.add(particles)

    // ── Wireframe torus (main) ─────────────────────
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.02, 8, 60),
      new THREE.MeshBasicMaterial({ color: 0xd4a853, wireframe: true, transparent: true, opacity: 0.12 })
    )
    scene.add(torus)

    // ── Floating icosahedron ───────────────────────
    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.5, 0),
      new THREE.MeshBasicMaterial({ color: 0x1a6cf5, wireframe: true, transparent: true, opacity: 0.15 })
    )
    ico.position.set(2, 1, -1)
    scene.add(ico)

    // ── Second torus ───────────────────────────────
    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.015, 6, 40),
      new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.10 })
    )
    torus2.position.set(-2.5, -0.5, -1)
    scene.add(torus2)

    // ── Octahedron ─────────────────────────────────
    const octa = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.4, 0),
      new THREE.MeshBasicMaterial({ color: 0xd4a853, wireframe: true, transparent: true, opacity: 0.1 })
    )
    octa.position.set(-1.8, 1.5, -2)
    scene.add(octa)

    // ── Mouse parallax ─────────────────────────────
    let mouseX = 0, mouseY = 0, scrollY = 0

    const onMouse  = (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => { scrollY = window.scrollY }

    document.addEventListener('mousemove', onMouse)
    window.addEventListener('scroll', onScroll)

    // ── Animation loop ─────────────────────────────
    let t = 0, rafId
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      t += 0.003
      particles.rotation.y = t * 0.2
      particles.rotation.x = t * 0.05
      torus.rotation.x     = t * 0.4
      torus.rotation.y     = t * 0.6
      ico.rotation.x       = t * 0.7
      ico.rotation.y       = t * 0.5
      torus2.rotation.x    = -t * 0.3
      torus2.rotation.y    = t * 0.8
      octa.rotation.x      = t * 0.6
      octa.rotation.z      = t * 0.4

      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05
      camera.position.z  = 4 - scrollY * 0.002

      renderer.render(scene, camera)
    }
    animate()

    // ── Resize ─────────────────────────────────────
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
    ref={canvasRef}
    style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,          // 🔥 FIXED
      pointerEvents: 'none'
    }}
  />
  )
}
