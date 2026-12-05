import { TooltipProvider } from '@/components/ui/tooltip'
import { ChapterEnd } from '@/components/ChapterEnd'
import { Cursor } from '@/components/Cursor'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { ScrollRail } from '@/components/ScrollRail'
import { Contact } from '@/components/sections/Contact'
import { Education } from '@/components/sections/Education'
import { Hero } from '@/components/sections/Hero'
import { Stack } from '@/components/sections/Stack'
import { Stats } from '@/components/sections/Stats'
import { Work } from '@/components/sections/Work'
import { PreferencesProvider } from '@/providers/PreferencesProvider'
import { useLanguage } from '@/providers/preferences-context'

const TOTAL = 5

function Page() {
  const { t } = useLanguage()
  return (
    <>
      <Navbar />
      <ScrollRail />
      <Cursor />
      <main className="lg:pl-6">
        <Hero />
        <Stats />
        <div className="pt-24 md:pt-32">
          <ChapterEnd index={1} total={TOTAL} nextLabel={`${t.nav.work}.`} nextHref="#work" />
        </div>
        <Work />
        <ChapterEnd index={2} total={TOTAL} nextLabel={`${t.nav.stack}.`} nextHref="#stack" />
        <Stack />
        <ChapterEnd index={3} total={TOTAL} nextLabel={`${t.nav.education}.`} nextHref="#education" />
        <Education />
        <ChapterEnd index={4} total={TOTAL} nextLabel={`${t.nav.contact}.`} nextHref="#contact" />
        <Contact />
      </main>
      <div className="lg:pl-6">
        <Footer />
      </div>
    </>
  )
}

export default function App() {
  return (
    <PreferencesProvider>
      <TooltipProvider delay={120}>
        <Page />
      </TooltipProvider>
    </PreferencesProvider>
  )
}
