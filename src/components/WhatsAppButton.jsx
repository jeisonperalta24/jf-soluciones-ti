import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/573117317968"
      target="_blank"
      className="whatsapp"
    >
      <FaWhatsapp size={35} />
    </a>
  );
}

export default WhatsAppButton;