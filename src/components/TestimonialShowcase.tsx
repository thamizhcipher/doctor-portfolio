import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/site'

export function TestimonialShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Custom cursor for the drag area
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 300, damping: 28, mass: 0.5 })
  const springY = useSpring(cursorY, { stiffness: 300, damping: 28, mass: 0.5 })
  const [isHovering, setIsHovering] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        cursorX.set(e.clientX - rect.left)
        cursorY.set(e.clientY - rect.top)
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [cursorX, cursorY])

  return (
    <div className="relative py-10" ref={containerRef} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
      {/* Custom Drag Cursor */}
      <motion.div 
        className="pointer-events-none absolute left-0 top-0 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold tracking-widest text-white backdrop-blur-md lg:flex shadow-xl"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: isHovering ? (isDragging ? 0.8 : 1) : 0, opacity: isHovering ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDragging ? 'SWIPING' : 'DRAG'}
      </motion.div>

      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2563EB] mb-4">Patient Voices</p>
          <h3 className="font-display text-4xl leading-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
            Real stories, real impact.
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${activeIndex === 0 ? 'border-slate-200 text-slate-300 cursor-not-allowed' : 'border-[#60A5FA] text-[#2563EB] hover:bg-[#2563EB] hover:text-white hover:scale-105'}`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setActiveIndex(Math.min(testimonials.length - 1, activeIndex + 1))}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${activeIndex === testimonials.length - 1 ? 'border-slate-200 text-slate-300 cursor-not-allowed' : 'border-[#60A5FA] text-[#2563EB] hover:bg-[#2563EB] hover:text-white hover:scale-105'}`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden w-full cursor-grab active:cursor-grabbing pb-12 pt-4" onMouseDown={() => setIsDragging(true)} onMouseUp={() => setIsDragging(false)} onMouseLeave={() => setIsDragging(false)}>
        <motion.div 
          className="flex gap-6"
          drag="x"
          dragConstraints={{ left: -((testimonials.length - 1) * 440), right: 0 }}
          animate={{ x: -(activeIndex * 440) }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          onDragEnd={(_, info) => {
            setIsDragging(false)
            if (info.offset.x < -50 && activeIndex < testimonials.length - 1) setActiveIndex(activeIndex + 1)
            else if (info.offset.x > 50 && activeIndex > 0) setActiveIndex(activeIndex - 1)
          }}
        >
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              className={`relative min-w-[320px] max-w-[320px] sm:min-w-[400px] sm:max-w-[400px] rounded-2xl border p-8 transition-colors duration-500 ${activeIndex === index ? 'border-white bg-white shadow-xl' : 'border-slate-200 bg-white/90 scale-[0.98]'}`}
              animate={{ scale: activeIndex === index ? 1 : 0.98, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Quote className="absolute right-8 top-8 h-12 w-12 text-[#DBEAFE]" />
              <div className="flex gap-1 text-[#f0c96f] mb-6">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-xl leading-relaxed text-[#0F172A] font-display mb-10 h-[120px] overflow-hidden">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
                <div className="h-12 w-12 rounded-full bg-[#2563EB] flex items-center justify-center text-white font-bold tracking-wider">
                  {item.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A]">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.context}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
