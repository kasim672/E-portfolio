import { Dock } from './components/Dock'
import { EasterEggs } from './components/EasterEggs'
import { MenuBar } from './components/MenuBar'
import { Notification } from './components/Notification'
import { Spotlight } from './components/Spotlight'
import { About } from './sections/About'
import { Contact, Footer } from './sections/Contact'
import { Desk } from './sections/Desk'
import { FieldMap } from './sections/FieldMap'
import { Research } from './sections/Research'
import { Shipped } from './sections/Shipped'
import { System } from './sections/System'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only-focusable left-3 top-3 z-[200] rounded-md bg-white px-3 py-2 shadow">
        skip to content
      </a>
      <MenuBar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Desk />
        <FieldMap />
        <Research />
        <About />
        <Shipped />
        <System />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <Spotlight />
      <Notification />
      <EasterEggs />
    </>
  )
}
