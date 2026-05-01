import { Activity, Brain, Cross, HeartHandshake } from 'lucide-react'

export const doctor = {
  name: 'Dr. Maya Srinivasan',
  specialization: 'Internal Medicine & Preventive Care Specialist',
  experience: 12,
  bio: 'Dr. Maya Srinivasan combines evidence-based medicine with a deeply human consultation style. Patients come to her clinic for careful listening, fast clarity, and treatment plans that feel thoughtful rather than rushed. Her practice is built around preventive care, long-term wellness, and making every appointment feel calm from the first click to the final follow-up.',
  heroImage:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80',
}

export const credentials = [
  { title: 'MBBS, MD (Internal Medicine)', subtitle: 'All India Institute of Medical Sciences' },
  { title: 'Board Certified Consultant', subtitle: 'Preventive and Lifestyle Medicine' },
  { title: 'Visiting Specialist', subtitle: 'Lotus Care Multispeciality Clinic' },
]

export const stats = [
  { value: '500+', label: 'Patients guided with trusted care' },
  { value: '4.9/5', label: 'Average patient satisfaction rating' },
  { value: '12+', label: 'Years of hands-on clinical experience' },
  { value: '48h', label: 'Typical follow-up response window' },
]

export const clinicDetails = {
  doctorShortName: 'Dr. Maya',
  location: 'Lotus Care Clinic, 24 Lake View Road, Chennai, India',
  phone: '+91 98765 43210',
  email: 'hello@drmayacare.com',
}

export const services = [
  {
    title: 'Preventive Health Consultations',
    description: 'Routine evaluations, long-term wellness planning, and early risk detection tailored to each patient profile.',
    icon: HeartHandshake,
  },
  {
    title: 'Chronic Condition Management',
    description: 'Structured follow-up for diabetes, blood pressure, thyroid concerns, and other ongoing health needs.',
    icon: Activity,
  },
  {
    title: 'Executive Health Reviews',
    description: 'Premium, time-efficient checkups for professionals who want high clarity and minimal friction.',
    icon: Brain,
  },
  {
    title: 'Second Opinion Consultations',
    description: 'Confident, evidence-driven reviews to help patients understand diagnoses, options, and next steps.',
    icon: Cross,
  },
]

export const testimonials = [
  {
    name: 'Ananya R.',
    context: 'Preventive care patient',
    quote:
      'I felt heard from the first minute. Dr. Maya explained every test, every decision, and gave me a plan that finally felt manageable.',
    rating: 5,
  },
  {
    name: 'Rahul Menon',
    context: 'Chronic care follow-up',
    quote:
      'The clinic feels calm, modern, and incredibly organized. Booking was simple and the consultation was one of the most reassuring medical experiences I have had.',
    rating: 5,
  },
  {
    name: 'Priya S.',
    context: 'Second opinion consultation',
    quote:
      'We came in feeling confused and left with total clarity. The way she communicates builds instant trust, especially when the situation feels overwhelming.',
    rating: 5,
  },
  {
    name: 'Vikram K.',
    context: 'Executive health review',
    quote:
      'Everything felt premium without losing warmth. The follow-up notes were clear, practical, and immediately useful.',
    rating: 5,
  },
  {
    name: 'Nisha Patel',
    context: 'First consultation',
    quote:
      'The entire experience felt elevated, from booking to check-in to the consultation itself. It gave me confidence before the appointment even started.',
    rating: 5,
  },
]

export const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Booking', href: '#booking' },
  { label: 'Contact', href: '#contact' },
]

export const socials = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
]

export const bookingConfig = {
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210',
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
}
