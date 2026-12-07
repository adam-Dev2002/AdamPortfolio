import type { PortfolioProject } from './portfolio'

export const projectDemos = {
  customerSupport: {
    videoId: 'PENaPN0amh8',
    videoSrc: '/videos/demos/customer-support.mp4',
    duration: '1:54',
    title: 'AI Customer Support & Lead Automation',
    thumbnail: '/images/demos/customer-support.jpg',
    description: 'See how customer inquiries, AI-assisted replies, and lead follow-ups come together.',
  },
  joblink: {
    videoId: '1xtLpkfpxR0',
    videoSrc: '/videos/demos/joblink.mp4',
    duration: '1:20',
    title: 'Joblink Tracker',
    thumbnail: '/images/demos/joblink.jpg',
    description: 'Explore a workspace for finding jobs, tracking applications, and planning next steps.',
  },
  appointmentBooking: {
    videoId: 'iWaJodQm4kY',
    videoSrc: '/videos/demos/appointment-booking.mp4',
    duration: '1:57',
    title: 'Appointment Booking Automation',
    thumbnail: '/images/demos/appointment-booking.jpg',
    description: 'Follow the booking journey, from scheduling an appointment to automated reminders.',
  },
} as const

export function demoGalleryFrame(demo: (typeof projectDemos)[keyof typeof projectDemos]) {
  return {
    src: demo.thumbnail,
    alt: `${demo.title} video thumbnail`,
    label: 'Demo video',
    videoId: demo.videoId,
    videoSrc: demo.videoSrc,
    caption: demo.description,
  }
}

export const appointmentDemoProject: PortfolioProject = {
  title: projectDemos.appointmentBooking.title,
  category: 'Web app · Booking & automation',
  description: projectDemos.appointmentBooking.description,
  details: 'An appointment workspace for business owners and staff, with bookings, client profiles, transaction history, and automatic email reminders.',
  technicalDetails: 'Built with Volt / Bootstrap 5, Node.js, SQLite, and n8n. The application manages bookings and client records, records payments, and connects to n8n for Gmail confirmations and reminders.',
  imageSrc: projectDemos.appointmentBooking.thumbnail,
  videoId: projectDemos.appointmentBooking.videoId,
  videoSrc: projectDemos.appointmentBooking.videoSrc,
  href: 'https://github.com/adam-Dev2002/Automated-Follow-Up-Appointment-Booking-CRM',
  linkLabel: 'View project on GitHub',
  external: true,
  gallery: [demoGalleryFrame(projectDemos.appointmentBooking)],
}
