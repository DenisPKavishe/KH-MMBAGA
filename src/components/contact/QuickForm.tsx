// "use client";

// import { useState, useEffect } from 'react';

// export default function QuickForm() {
//   const [formSubmitted, setFormSubmitted] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const reveals = document.querySelectorAll('.reveal-form');
//       reveals.forEach((reveal) => {
//         const windowHeight = window.innerHeight;
//         const revealTop = reveal.getBoundingClientRect().top;
//         const revealPoint = 150;
//         if (revealTop < windowHeight - revealPoint) {
//           reveal.classList.add('visible');
//         }
//       });
//     };
//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     alert("✓ Message received! Our team will contact you within 24 hours. Thank you for reaching out to KH MMBAGA.");
//     (e.target as HTMLFormElement).reset();
//     setFormSubmitted(true);
//     setTimeout(() => setFormSubmitted(false), 3000);
//   };

//   return (
//     <section className="py-16 bg-gray-900 text-white">
//       <div className="max-w-4xl mx-auto px-6 text-center">
//         <div className="reveal-form transition-all duration-700">
//           <i className="fas fa-paper-plane text-orange-400 text-4xl mb-4"></i>
//           <h3 className="text-3xl font-bold mb-3">Send Us a Quick Message</h3>
//           <p className="text-gray-300 mb-8">Fill the form below and we'll get back to you shortly</p>
//         </div>

//         <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 text-left">
//           <input
//             type="text"
//             placeholder="Your Name *"
//             required
//             className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
//           />
//           <input
//             type="email"
//             placeholder="Email Address *"
//             required
//             className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
//           />
//           <input
//             type="tel"
//             placeholder="Phone Number"
//             className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
//           />
//           <select className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500">
//             <option>Inquiry Type</option>
//             <option>Construction Project</option>
//             <option>Painting Services</option>
//             <option>Material Supply</option>
//             <option>General Question</option>
//           </select>
//           <textarea
//             rows={3}
//             placeholder="Your Message *"
//             required
//             className="md:col-span-2 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
//           ></textarea>
//           <button
//             type="submit"
//             className="md:col-span-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
//           >
//             <i className="fas fa-paper-plane"></i> Send Message
//             <i className="fas fa-arrow-right"></i>
//           </button>
//         </form>
        
//         {formSubmitted && (
//           <div className="mt-4 text-green-400 text-sm animate-fade-in">
//             ✓ Message sent successfully!
//           </div>
//         )}
        
//         <p className="text-gray-400 text-xs mt-4">
//           <i className="fas fa-lock text-orange-400"></i> Your information is safe with us
//         </p>
//       </div>

//       <style jsx>{`
//         .reveal-form {
//           opacity: 0;
//           transform: translateY(30px);
//           transition: opacity 0.7s ease, transform 0.7s ease;
//         }
//         .reveal-form.visible {
//           opacity: 1;
//           transform: translateY(0);
//         }
        
//         .animate-fade-in {
//           animation: fadeIn 0.3s ease-out forwards;
//         }
        
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </section>
//   );
// }




"use client";

import { useState, useEffect } from "react";

export default function QuickForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal-form");

      reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSending(true);

    const form = e.target as HTMLFormElement;

    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const inquiry = formData.get("inquiry");
    const message = formData.get("message");

    // WhatsApp Number
    const whatsappNumber = "25546965913";

    // Message Format
    const whatsappMessage = `
📩 *New Website Inquiry*

👤 Name: ${name}
📧 Email: ${email}
📞 Phone: ${phone}
📌 Inquiry Type: ${inquiry}

📝 Message:
${message}
    `;

    // Open WhatsApp
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");

    // Reset Form
    form.reset();

    // Show Success Animation for 10 seconds
    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
      setSending(false);
    }, 10000);
  };

  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="reveal-form transition-all duration-700">
          <i className="fas fa-paper-plane text-orange-400 text-4xl mb-4"></i>

          <h3 className="text-3xl font-bold mb-3">
            Send Us a Quick Message
          </h3>

          <p className="text-gray-300 mb-8">
            Fill the form below and we'll get back to you shortly
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-4 text-left"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name *"
            required
            className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address *"
            required
            className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
          />

          <select
            name="inquiry"
            className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500"
          >
            <option>Inquiry Type</option>
            <option>Construction Project</option>
            <option>Painting Services</option>
            <option>Material Supply</option>
            <option>General Question</option>
          </select>

          <textarea
            rows={3}
            name="message"
            placeholder="Your Message *"
            required
            className="md:col-span-2 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition"
          ></textarea>

          <button
            type="submit"
            disabled={sending}
            className={`md:col-span-2 font-bold py-3 rounded-xl transition-all duration-300 transform flex items-center justify-center gap-3 ${
              formSubmitted
                ? "bg-green-600 scale-105"
                : "bg-orange-500 hover:bg-orange-600 hover:scale-105"
            }`}
          >
            {formSubmitted ? (
              <>
                <i className="fab fa-whatsapp whatsapp-spin text-2xl"></i>
                Send Successfully
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane"></i>
                Send Message
                <i className="fas fa-arrow-right"></i>
              </>
            )}
          </button>
        </form>

        <p className="text-gray-400 text-xs mt-4">
          <i className="fas fa-lock text-orange-400"></i> Your information is
          safe with us
        </p>
      </div>

      <style jsx>{`
        .reveal-form {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .reveal-form.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .whatsapp-spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}