import {
  ArrowRight,
  Award,
  CalendarCheck2,
  CheckCircle2,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircleMore,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, useInView } from 'framer-motion'
import Lenis from 'lenis'
import { BookingTabs } from './components/BookingTabs'
import { Button } from './components/Button'
import { Card } from './components/Card'
import { Section } from './components/Section'
import { TestimonialShowcase } from './components/TestimonialShowcase'
import { clinicDetails, credentials, doctor, navigationItems, services, socials, stats } from './data/site'

const enterUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 })
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 })

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { height, width, left, top } = ref.current!.getBoundingClientRect()
    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)
    x.set(middleX * 0.2)
    y.set(middleY * 0.2)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: springX.get(), y: springY.get() }}
      style={{ display: 'inline-block' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const { scrollYProgress, scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 1000], ['0%', '15%'])
  const heroScale = useTransform(scrollY, [0, 1000], [1, 1.1])

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 1,
      autoRaf: true,
    })
    return () => lenis.destroy()
  }, [])

  return (
    <div className="relative overflow-hidden bg-[#F8FAFC] text-[#0F172A] selection:bg-[#2563EB]/20">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <div className="surface-bg fixed inset-0 -z-20" />
      <div className="surface-grid fixed inset-0 -z-10" />

      <div className="absolute inset-x-0 top-0 z-40 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 rounded-lg bg-white/76 px-3 py-2 shadow-sm backdrop-blur-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#2563EB] text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div className="hidden sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">Private Practice</p>
              <p className="font-display text-2xl leading-none text-[#0F172A]">{doctor.name}</p>
            </div>
          </a>

          <nav className="hidden rounded-lg border border-white/80 bg-white/66 p-1 shadow-sm backdrop-blur-xl lg:flex">
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-blue-400/50 hover:text-[#2563EB] hover:shadow-sm nav-text"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Magnetic>
            <Button href="#booking" className="hidden md:inline-flex shadow-lg shadow-[#2563EB]/20 text-white">
              Book
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Magnetic>
        </div>
      </div>

      <main id="top">
        <Section className="relative pt-8 sm:pt-10">
          <div className="grid min-h-[calc(100vh-8rem)] gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
            <motion.div variants={stagger} initial="hidden" animate="visible" className="relative flex flex-col justify-center">
              <motion.div variants={enterUp} className="mb-6 inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-white/70 px-3 py-2 text-sm text-slate-700 backdrop-blur-md shadow-sm">
                <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                Trusted by 500+ patients
              </motion.div>
              <motion.p variants={enterUp} className="text-sm font-semibold uppercase tracking-[0.24em] text-[#60A5FA]">
                Internal Medicine / Preventive Care / Chennai
              </motion.p>
              <motion.h1 variants={enterUp} className="mt-5 font-display text-5xl leading-none sm:text-6xl lg:text-7xl text-[#0F172A]">
                {doctor.name}
              </motion.h1>
              <motion.p variants={enterUp} className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                A calm, precise, patient-first portfolio for modern internal medicine and preventive care.
              </motion.p>
              <motion.div variants={enterUp} className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Magnetic>
                  <Button href="#booking" className="shadow-xl shadow-[#2563EB]/30 w-full sm:w-auto text-white">
                    Book Appointment
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button href="#testimonials" variant="secondary" className="w-full sm:w-auto text-[#0F172A]">
                    Patient Stories
                  </Button>
                </Magnetic>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: 'easeOut', delay: 0.15 }}
              className="relative flex flex-col justify-center"
            >
              <div className="absolute left-6 top-12 h-64 w-64 rounded-full bg-[#60A5FA] blur-[100px] opacity-30" />
              <div className="absolute bottom-8 right-6 h-64 w-64 rounded-full bg-[#2563EB] blur-[120px] opacity-20" />

              <div className="relative mx-auto w-full max-w-[540px] mt-16 lg:mt-18">
                <motion.div 
                  style={{ y: heroY }} 
                  className="relative overflow-hidden rounded-[2rem] rounded-tr-[8rem] rounded-bl-[8rem] shadow-2xl shadow-[#2563EB]/15 border-4 border-white"
                >
                  <motion.img 
                    style={{ scale: heroScale }}
                    src={doctor.heroImage} 
                    alt={doctor.name} 
                    className="h-[600px] w-full object-cover object-top" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent mix-blend-multiply pointer-events-none" />
                </motion.div>
                
                {/* Modern floating element */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-4 bottom-12 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:-right-8"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB]">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-[#0F172A]">Top Rated</p>
                      <p className="text-sm font-medium text-slate-500">Care Specialist</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </Section>

        <Section className="mt-10 relative z-10">
          <div className="grid gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <motion.div key={stat.label} whileHover={{ y: -5 }}>
                <Card className="h-full">
                  <p className="font-sans font-bold tracking-tight text-4xl text-[#0F172A]">
                    <AnimatedStat value={stat.value} />
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="about" className="py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={stagger}>
              <SectionLabel label="About" />
              <motion.h2 variants={enterUp} className="mt-4 max-w-xl font-display text-5xl leading-tight text-[#0F172A]">
                Built around clarity, prevention, and steady clinical judgment.
              </motion.h2>
              <motion.p variants={enterUp} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                <strong>{doctor.name}</strong> combines <strong>evidence-based medicine</strong> with a warm consultation style. Patients come for careful listening, fast clarity, and treatment plans that feel <strong>thoughtful rather than rushed</strong>.
              </motion.p>
            </motion.div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-[#2563EB]" />
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">Credentials</p>
                </div>
                <div className="mt-5 space-y-3">
                  {credentials.map((credential) => (
                    <div key={credential.title} className="rounded-md border border-slate-200 bg-white/70 p-4">
                      <p className="font-semibold text-[#0F172A]">{credential.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{credential.subtitle}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#60A5FA]" />
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">Practice Feel</p>
                </div>
                <div className="mt-5 space-y-3">
                  {['Plain-language explanations', 'Preventive care before escalation', 'Follow-up that feels personal'].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-md bg-[#DBEAFE]/50 p-4">
                      <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />
                      <p className="text-sm font-medium text-[#0F172A]">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Section>

        <Section id="services" className="py-20">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel label="Services" />
              <h2 className="mt-4 max-w-2xl font-display text-5xl leading-tight text-[#0F172A]">
                Focused care paths for the patients who need clarity now.
              </h2>
            </div>
            <p className="max-w-lg text-base leading-8 text-slate-600">
              Four clear service lanes, presented as equal cards so the portfolio feels calm and easy to scan.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -30, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.12 }}
              >
                <Card className="service-card flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <motion.div 
                      className="service-icon rounded-md bg-[#DBEAFE] p-3 text-[#2563EB]"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    >
                      <service.icon className="h-6 w-6" />
                    </motion.div>
                    <span className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl leading-tight text-[#0F172A]">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600 flex-1">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        <section id="testimonials" className="bg-[#DBEAFE]/40 py-20">
          <Section>
            <TestimonialShowcase />
          </Section>
        </section>

        <Section id="booking" className="py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionLabel label="Booking" />
              <h2 className="mt-4 max-w-xl font-display text-5xl leading-tight text-[#0F172A]">
                Two simple routes from interest to appointment.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Keep the conversion path clean: WhatsApp for instant contact, EmailJS form for structured requests.
              </p>

              <div className="mt-8 grid gap-4">
                <MiniFeature icon={MessageCircleMore} title="WhatsApp booking" text="Fast message handoff with a pre-filled appointment request." />
                <MiniFeature icon={CalendarCheck2} title="Direct form" text="Name, phone, preferred date and time, sent through EmailJS." />
              </div>
            </div>

            <BookingTabs />
          </div>
        </Section>

        <Section id="contact" className="pb-20">
          <div className="grid gap-4 md:grid-cols-3">
            <ContactCard icon={MapPin} label="Location" value={clinicDetails.location} />
            <ContactCard icon={Phone} label="Phone" value={clinicDetails.phone} />
            <ContactCard icon={Mail} label="Email" value={clinicDetails.email} />
          </div>
        </Section>
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-8 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-display text-3xl text-[#0F172A]">{doctor.name}</p>
            <p className="text-sm text-slate-500">{doctor.specialization}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-500 transition hover:text-[#2563EB]">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 150, damping: 15 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Magnetic>
          <Button href="#booking" className="shadow-2xl shadow-[#2563EB]/40 !rounded-full !px-6 !py-4 text-base tracking-wide">
            <CalendarCheck2 className="h-5 w-5" />
            Book Now
          </Button>
        </Magnetic>
      </motion.div>
    </div>
  )
}

function SectionLabel({ label }: { label: string }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2563EB]">{label}</p>
}

function MiniFeature({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof CalendarCheck2
  title: string
  text: string
}) {
  return (
    <motion.div whileHover={{ x: 4 }} className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white/72 p-4 shadow-sm">
      <div className="rounded-md bg-[#DBEAFE] p-3 text-[#2563EB]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-semibold text-[#0F172A]">{title}</p>
        <p className="mt-1 text-sm leading-7 text-slate-600">{text}</p>
      </div>
    </motion.div>
  )
}

function ContactCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin
  label: string
  value: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.32 }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full">
        <div className="w-fit rounded-md bg-[#DBEAFE] p-3 text-[#2563EB]">
          <Icon className="h-5 w-5" />
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
        <p className="mt-3 text-base leading-8 text-[#0F172A]">{value}</p>
      </Card>
    </motion.div>
  )
}

function AnimatedStat({ value }: { value: string }) {
  const match = value.match(/[\d.]+/);
  if (!match) return <span>{value}</span>;
  
  const numStr = match[0];
  const numValue = parseFloat(numStr);
  const suffix = value.replace(numStr, '');
  const isFloat = numStr.includes('.');

  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 60 });
  
  useEffect(() => {
    if (isInView) {
      motionValue.set(numValue);
    }
  }, [isInView, numValue, motionValue]);

  const displayValue = useTransform(springValue, (current) => {
    return isFloat ? current.toFixed(1) : Math.round(current).toString();
  });

  return (
    <span ref={ref} className="inline-flex items-center">
      <motion.span>{displayValue}</motion.span>
      <span>{suffix}</span>
    </span>
  );
}

export default App
