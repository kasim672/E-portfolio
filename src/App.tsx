import { MenuBar } from './components/MenuBar'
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
      <a href="#research" className="sr-only-focusable left-3 top-3 z-[200] rounded-md bg-white px-3 py-2 shadow">
        skip to research
      </a>
      <MenuBar />
      <main>
        <Desk />
        <FieldMap />
        <Research />
        <About />
        <Shipped />
        <System />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
