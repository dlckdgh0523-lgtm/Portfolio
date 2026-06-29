import { Suspense, lazy } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { TechStack } from './sections/TechStack'
import { Security } from './sections/Security'
import { Contact } from './sections/Contact'

const Background = lazy(() => import('./three/Background'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export default function App() {
  const webgl = hasWebGL()
  return (
    <>
      {webgl ? (
        <ErrorBoundary
          fallback={<div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_70%_30%,#0f1a2b_0%,#070b11_60%)]" />}
        >
          <Suspense fallback={<div className="fixed inset-0 -z-10 bg-base" />}>
            <Background />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_70%_30%,#0f1a2b_0%,#070b11_60%)]" />
      )}

      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Security />
        <Contact />
      </main>
    </>
  )
}
