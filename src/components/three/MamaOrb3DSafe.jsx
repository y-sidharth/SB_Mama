import { Component, useState, useEffect } from 'react'
import MamaOrb from '../MamaOrb'

class OrbErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

export default function MamaOrb3DSafe(props) {
  const [webgl, setWebgl] = useState(true)
  const [MamaOrb3D, setMamaOrb3D] = useState(null)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const ok = !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      setWebgl(ok)
      if (ok) {
        import('./MamaOrb3D').then((m) => setMamaOrb3D(() => m.default))
      }
    } catch {
      setWebgl(false)
    }
  }, [])

  if (!webgl || !MamaOrb3D) {
    return (
      <MamaOrb
        size={props.size || 200}
        hue={props.hue || 32}
        speaking={props.speaking}
        phase={props.phase}
      />
    )
  }

  return (
    <OrbErrorBoundary
      fallback={
        <MamaOrb
          size={props.size || 200}
          hue={props.hue || 32}
          speaking={props.speaking}
          phase={props.phase}
        />
      }
    >
      <MamaOrb3D {...props} />
    </OrbErrorBoundary>
  )
}
