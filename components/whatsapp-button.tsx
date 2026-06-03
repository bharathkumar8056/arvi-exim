import Link from 'next/link'
import Image from 'next/image'

export function WhatsAppButton() {
  const phoneNumber = '8778032747'
  const message = "Hi, I'm interested in learning more about ARVI EXIM's millets products."
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 rounded-full w-16 h-16 flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 active:scale-95"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <Image
        src="/images/whatsapp.png"
        alt="WhatsApp"
        width={64}
        height={64}
        className="object-contain"
        priority
      />
    </Link>
  )
}
