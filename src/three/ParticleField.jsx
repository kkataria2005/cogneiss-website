import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import gsap from 'gsap'
import { colors } from '../tokens/colors.js'

const vertexShader = `
    uniform float uTime;
    uniform float uMorph;
    uniform float uPixelRatio;

    attribute float aSize;
    attribute vec3 aColor;
    attribute float aRandom;

    attribute vec3 aPos0;
    attribute vec3 aPos1;
    attribute vec3 aPos2;
    attribute vec3 aPos3;

    varying vec3 vColor;
    varying float vAlpha;

    void main() {
        vColor = aColor;

        vec3 pos;
        if(uMorph <= 1.0) {
            pos = mix(aPos0, aPos1, uMorph);
        } else if(uMorph <= 2.0) {
            pos = mix(aPos1, aPos2, uMorph - 1.0);
        } else {
            pos = mix(aPos2, aPos3, uMorph - 2.0);
        }

        float breathing = sin(uTime * 0.5 + aRandom * 50.0) * 0.1;
        pos += normalize(pos) * breathing;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

        vAlpha = 0.5 + 0.5 * sin(uTime * (1.0 + aRandom * 2.0));

        float size = aSize * uPixelRatio * 2.0;
        gl_PointSize = size * (20.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
    }
`

const fragmentShader = `
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
        float dist = distance(gl_PointCoord, vec2(0.5));
        if (dist > 0.5) discard;
        float glow = pow(1.0 - (dist * 2.0), 3.0);
        gl_FragColor = vec4(vColor, glow * vAlpha);
    }
`

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch (e) {
    return false
  }
}

const ParticleField = forwardRef(function ParticleField(_props, ref) {
  const containerRef = useRef(null)
  const [webglSupported] = useState(isWebGLAvailable)
  const sceneApiRef = useRef(null)

  useImperativeHandle(ref, () => ({
    setMorph(value) {
      if (sceneApiRef.current) sceneApiRef.current.morphObj.value = value
    },
    get camera() {
      return sceneApiRef.current ? sceneApiRef.current.camera : null
    },
  }))

  useEffect(() => {
    if (!webglSupported || !containerRef.current) return

    const isMobile = window.innerWidth < 1024
    const PARTICLE_COUNT = isMobile ? 20000 : 50000
    const bloomStrength = isMobile ? 0.3 : 0.5

    let width = window.innerWidth
    let height = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000)
    camera.position.z = 18

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 1.5))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    containerRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BufferGeometry()
    const pos0 = new Float32Array(PARTICLE_COUNT * 3)
    const pos1 = new Float32Array(PARTICLE_COUNT * 3)
    const pos2 = new Float32Array(PARTICLE_COUNT * 3)
    const pos3 = new Float32Array(PARTICLE_COUNT * 3)
    const sizes = new Float32Array(PARTICLE_COUNT)
    const particleColors = new Float32Array(PARTICLE_COUNT * 3)
    const randoms = new Float32Array(PARTICLE_COUNT)

    const palette = colors.particle.map((hex) => new THREE.Color(hex))

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      const color = palette[Math.floor(Math.random() * palette.length)]
      particleColors[i3] = color.r
      particleColors[i3 + 1] = color.g
      particleColors[i3 + 2] = color.b
      sizes[i] = 0.5 + Math.random() * 2.0
      randoms[i] = Math.random()

      const r0 = 2.5 + Math.pow(Math.random(), 2.0) * 5.0
      const theta0 = Math.random() * Math.PI * 2
      const phi0 = Math.acos(2 * Math.random() - 1)
      pos0[i3] = r0 * Math.sin(phi0) * Math.cos(theta0)
      pos0[i3 + 1] = r0 * Math.sin(phi0) * Math.sin(theta0)
      pos0[i3 + 2] = r0 * Math.cos(phi0)

      const r1 = 4.0
      const theta1 = Math.random() * Math.PI * 2
      const phi1 = Math.acos(2 * Math.random() - 1)
      pos1[i3] = r1 * Math.sin(phi1) * Math.cos(theta1)
      pos1[i3 + 1] = r1 * Math.sin(phi1) * Math.sin(theta1)
      pos1[i3 + 2] = r1 * Math.cos(phi1)

      const u = Math.random() * Math.PI * 2
      const R = 3.5
      const r = 1.0
      const tx = (R + r * Math.cos(3 * u)) * Math.cos(2 * u)
      const ty = (R + r * Math.cos(3 * u)) * Math.sin(2 * u)
      const tz = r * Math.sin(3 * u)
      pos2[i3] = tx + (Math.random() - 0.5) * 0.5
      pos2[i3 + 1] = ty + (Math.random() - 0.5) * 0.5
      pos2[i3 + 2] = tz + (Math.random() - 0.5) * 0.5

      const r3 = 8.0 + Math.random() * 12.0
      const theta3 = Math.random() * Math.PI * 2
      const phi3 = Math.acos(2 * Math.random() - 1)
      pos3[i3] = r3 * Math.sin(phi3) * Math.cos(theta3)
      pos3[i3 + 1] = r3 * Math.sin(phi3) * Math.sin(theta3)
      pos3[i3 + 2] = r3 * Math.cos(phi3)
    }

    geometry.setAttribute('aPos0', new THREE.BufferAttribute(pos0, 3))
    geometry.setAttribute('aPos1', new THREE.BufferAttribute(pos1, 3))
    geometry.setAttribute('aPos2', new THREE.BufferAttribute(pos2, 3))
    geometry.setAttribute('aPos3', new THREE.BufferAttribute(pos3, 3))
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    geometry.setAttribute('aColor', new THREE.BufferAttribute(particleColors, 3))
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1))
    geometry.setAttribute('position', new THREE.BufferAttribute(pos0, 3))

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(new THREE.Vector2(width / 2, height / 2), bloomStrength, 0.3, 0.95)
    composer.addPass(bloom)
    composer.addPass(new OutputPass())

    const morphObj = { value: 0 }
    const clock = new THREE.Clock()

    function animate() {
      const elapsed = clock.getElapsedTime()
      material.uniforms.uTime.value = elapsed
      material.uniforms.uMorph.value = morphObj.value

      particles.rotation.y += 0.001
      particles.rotation.z += 0.0005

      composer.render()
    }
    gsap.ticker.add(animate)

    function handleResize() {
      width = window.innerWidth
      height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      composer.setSize(width, height)
      bloom.resolution.set(width / 2, height / 2)
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio()
    }
    window.addEventListener('resize', handleResize)

    sceneApiRef.current = { morphObj, camera }

    return () => {
      gsap.ticker.remove(animate)
      window.removeEventListener('resize', handleResize)
      composer.dispose()
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
      sceneApiRef.current = null
    }
  }, [webglSupported])

  if (!webglSupported) {
    return (
      <div
        id="canvas-container"
        style={{ background: 'radial-gradient(circle at 50% 50%, #1a1a2e 0%, #050505 100%)' }}
      />
    )
  }

  return <div id="canvas-container" ref={containerRef} />
})

export default ParticleField
