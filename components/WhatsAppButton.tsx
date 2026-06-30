import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/8801941646278?text=Hello%2C%20I%20am%20interested%20in%20your%20industrial%20boilers.%20Please%20send%20me%20a%20quote."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  )
}
