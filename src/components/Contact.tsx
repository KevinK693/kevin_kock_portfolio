import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-10 md:px-24 py-24"
    >
      <div className="text-center mb-12">
        <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">
          Prenons Contact
        </h2>
        <p className="text-white/60 text-base max-w-xl mx-auto leading-relaxed">
          Je suis toujours curieux de découvrir de nouvelles idées. N'hésitez pas à me contacter si
          vous souhaitez travailler ensemble.
        </p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12">

        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Contact Information</h3>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <div className="text-white mt-1"><FaEnvelope size={20} /></div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <a href="mailto:kevinkock69@gmail.com" className="text-white/60 hover:text-white transition-colors text-sm">
                    kevinkock69@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-white mt-1"><FaPhone size={20} /></div>
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <p className="text-white/60 text-sm">06 29 26 33 26</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-white mt-1"><FaMapMarkerAlt size={20} /></div>
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-white/60 text-sm">Meyzieu, 69330, France</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Connect With Me</h3>
            <div className="flex gap-5">
              <a href="https://www.linkedin.com/in/kevin-kock69/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <FaLinkedin size={28} />
              </a>
              <a href="https://github.com/KevinK693" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <FaGithub size={28} />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col gap-5">
          <h3 className="text-white text-xl font-semibold text-center">Envoyer un message</h3>

          <div className="flex flex-col gap-1">
            <label className="text-white/70 text-sm font-medium">Votre Nom</label>
            <input
              type="text" name="name" value={formData.name} onChange={handleChange}
              placeholder="John Doe..."
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/70 text-sm font-medium">Votre Email</label>
            <input
              type="email" name="email" value={formData.email} onChange={handleChange}
              placeholder="john@gmail.com"
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/70 text-sm font-medium">Votre Message</label>
            <textarea
              name="message" value={formData.message} onChange={handleChange}
              placeholder="Message..." rows={4}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors text-sm resize-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={status === "sending" || status === "sent"}
            className="w-full bg-white/5 border border-white/10 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors cursor-pointer mt-2"
          >
            {status === "sending" ? "Envoi en cours..." : status === "sent" ? "✓ Message envoyé !" : status === "error" ? "✗ Erreur, réessaie" : "Envoyer"}
          </button>
        </div>

      </div>
    </section>
  );
};

export default Contact;