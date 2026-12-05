import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, FileText, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { certificates, educationPath, type Certificate } from '@/data/education'
import type { Lang } from '@/i18n/dictionary'
import { useLanguage } from '@/providers/preferences-context'
import { Reveal, SplitLines } from '../motion'
import { EASE_OUT } from '../easing'

function pick(map: Partial<Record<Lang, string>> & { en: string }, lang: Lang): string {
  return map[lang] ?? map.en
}

function CertificateCard({ cert, index, onOpen }: { cert: Certificate; index: number; onOpen: () => void }) {
  const { lang, t } = useLanguage()
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: (index % 3) * 0.08 }}
    >
      <Card className="group h-full gap-0 rounded-none bg-transparent py-0 ring-0">
        <button
          type="button"
          onClick={onOpen}
          data-cursor="view"
          data-cursor-label={t.education.view.split(' ')[0]}
          aria-haspopup="dialog"
          aria-label={`${t.education.view}: ${cert.title[lang]}`}
          className="relative block aspect-[4/3] overflow-hidden border border-line bg-muted"
        >
          <img
            src={pick(cert.preview, lang)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
          />
          <span className="label-mono absolute top-3 left-3 bg-background px-2 py-1 text-[10px]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </button>
        <CardContent className="px-0 pt-5">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="outline" className="label-mono h-6 rounded-none border-line px-2 text-[10px]">
              {cert.tag}
            </Badge>
            <span className="label-mono text-muted-foreground">{cert.date[lang]}</span>
          </div>
          <h3 className="mt-4 text-xl leading-tight font-semibold tracking-tight">{cert.title[lang]}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {cert.issuer[lang]}
            {cert.hours ? ` · ${cert.hours} ${t.education.hours}` : ''}
          </p>
        </CardContent>
      </Card>
    </motion.li>
  )
}

function CertificateDialog({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  const { lang, t } = useLanguage()
  return (
    <Dialog open={cert !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="block max-h-[94svh] gap-0 overflow-y-auto rounded-none border border-line p-0 sm:max-w-5xl">
        {cert && (
          <>
            <DialogHeader className="gap-2 p-6 pr-14 md:p-8 md:pr-16">
              <p className="label-mono text-muted-foreground">
                {cert.issuer[lang]} · {t.education.issued} {cert.date[lang]}
              </p>
              <DialogTitle className="font-display text-[clamp(1.6rem,3.6vw,2.75rem)] leading-[0.95]">
                {cert.title[lang]}
              </DialogTitle>
              <DialogDescription className="sr-only">{cert.issuer[lang]}</DialogDescription>
            </DialogHeader>
            <div className="border-y border-line bg-muted">
              {/* Desktop: inline PDF viewer. Mobile browsers rarely render inline PDFs, so show the preview image. */}
              <object
                data={`${pick(cert.file, lang)}#view=FitH&toolbar=0`}
                type="application/pdf"
                className="hidden h-[68svh] w-full md:block"
                aria-label={cert.title[lang]}
              >
                <img src={pick(cert.preview, lang)} alt={cert.title[lang]} className="w-full" />
              </object>
              <img src={pick(cert.preview, lang)} alt={cert.title[lang]} className="w-full md:hidden" />
            </div>
            <div className="flex flex-wrap gap-3 p-6 md:p-8">
              <Button
                size="lg"
                className="h-11 rounded-none px-5"
                render={<a href={pick(cert.file, lang)} target="_blank" rel="noreferrer" />}
                nativeButton={false}
              >
                <FileText data-icon="inline-start" />
                {t.education.openPdf}
                <ExternalLink data-icon="inline-end" />
              </Button>
              {cert.verifyUrl && (
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 rounded-none bg-transparent px-5"
                  render={<a href={cert.verifyUrl} target="_blank" rel="noreferrer" />}
                  nativeButton={false}
                >
                  <ShieldCheck data-icon="inline-start" />
                  {t.education.verify}
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function Education() {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState<Certificate | null>(null)

  return (
    <section id="education" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 pt-28 pb-24 md:px-12 md:pt-40 md:pb-32">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <Reveal y={10}>
            <p className="label-mono text-muted-foreground">{t.education.eyebrow}</p>
          </Reveal>
          <h2 className="mt-5">
            <SplitLines lines={[t.education.title]} className="font-display text-[clamp(2.25rem,9vw,8rem)]" />
          </h2>
        </div>
        <Reveal className="md:col-span-5" delay={0.1}>
          <p className="max-w-[44ch] leading-relaxed text-foreground/75">{t.education.lead}</p>
        </Reveal>
      </div>

      <div className="mt-16">
        <p className="label-mono hairline border-b pb-3 text-muted-foreground">{t.education.path}</p>
        <ol>
          {educationPath.map((item, i) => (
            <Reveal
              as="li"
              key={item.place.en}
              delay={i * 0.06}
              className="hairline grid gap-2 border-b py-7 md:grid-cols-12 md:items-baseline md:gap-6 md:py-9"
            >
              <span className="label-mono text-muted-foreground md:col-span-2">{String(i + 1).padStart(2, '0')}</span>
              <span className="md:col-span-5">
                <span className="block text-[clamp(1.5rem,2.8vw,2.5rem)] leading-none font-extrabold tracking-tight [font-family:var(--font-display)] [font-stretch:112%]">
                  {item.place[lang]}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">{item.title[lang]}</span>
              </span>
              <span className="text-sm leading-relaxed text-foreground/75 md:col-span-3">{item.note[lang]}</span>
              <span className="label-mono text-muted-foreground md:col-span-2 md:text-right">{item.period[lang]}</span>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-24">
        <div className="hairline flex items-baseline justify-between border-b pb-3">
          <p className="label-mono text-muted-foreground">{t.education.certificates}</p>
          <p className="label-mono text-muted-foreground">{String(certificates.length).padStart(2, '0')}</p>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <CertificateCard key={cert.id} cert={cert} index={i} onOpen={() => setActive(cert)} />
          ))}
        </ul>
      </div>

      <CertificateDialog cert={active} onClose={() => setActive(null)} />
    </section>
  )
}
