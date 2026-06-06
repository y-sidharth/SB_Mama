import { Component } from 'react'
import MamaOrb from './MamaOrb'

// Catches any render/runtime error and shows a warm "Working on it" instead of
// a raw error or a white screen — the demo always stays graceful.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    // log quietly for devs; never surface the raw error to the user
    if (import.meta.env.DEV) console.warn('[Mama] caught:', error, info)
    document.getElementById('boot-loader')?.classList.add('boot-loader--hide')
  }

  reset = () => this.setState({ failed: false })

  render() {
    if (!this.state.failed) return this.props.children

    return (
      <>
        <div className="app-bg" />
        <div className="app-grain" />
        <div className="app-shell grid min-h-[100dvh] place-items-center px-8 text-center">
          <MamaOrb size={150} hue={32} speaking />
          <h1 className="mt-8 font-display text-3xl font-light text-ink">Working on it…</h1>
          <p className="mt-2 max-w-xs text-ink-soft">
            Just a moment, love — let me catch my breath and try that again.
          </p>
          <button
            onClick={this.reset}
            className="mt-7 min-h-[48px] rounded-full bg-cta px-7 font-semibold text-white shadow-warm active:bg-cta-press"
          >
            Try again
          </button>
        </div>
      </>
    )
  }
}
