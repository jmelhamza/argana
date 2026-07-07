import { FaWhatsapp } from 'react-icons/fa';
import useContent from '../../hooks/useContent';

export default function WhatsAppButton() {
  const { data } = useContent('contact');
  const phone = data?.whatsapp?.en || '2126XXXXXXXXX';

  return (
    <a
      href={`https://wa.me/${phone}?text=Hello!%20I%27m%20interested%20in%20your%20Argan%20products.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
