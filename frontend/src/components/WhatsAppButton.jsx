import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
    const phoneNumber = "573001234567"; // Replace with real number
    const message = "Hola Paris Boutique, estoy interesado en sus productos.";
    const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-[100] transition-transform hover:scale-110 flex items-center justify-center"
            title="Contáctanos por WhatsApp"
        >
            <MessageCircle size={32} fill="white" />
        </a>
    );
}
