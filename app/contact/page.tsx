"use client";

import { useState } from "react";
import Button from "@/components/Button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission - just show confirmation
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", role: "", message: "" });
    }, 5000);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Contactez-nous</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Une question ? Un besoin spécifique ? Nous sommes là pour vous accompagner.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-2xl px-4 pb-24 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="rounded-lg border border-[#00ff88] bg-[#00ff88]/10 p-8 text-center">
            <svg
              className="mx-auto h-16 w-16 text-[#00ff88] mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-2">Message envoyé !</h2>
            <p className="text-gray-300">
              Nous vous répondrons dans les plus brefs délais. Merci pour votre intérêt.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Nom
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-white placeholder-gray-500 focus:border-[#00d4ff] focus:outline-none"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-white placeholder-gray-500 focus:border-[#00d4ff] focus:outline-none"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-2">
                Rôle
              </label>
              <select
                id="role"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-white focus:border-[#00d4ff] focus:outline-none"
              >
                <option value="">Sélectionnez votre rôle</option>
                <option value="coach">Coach</option>
                <option value="directeur">Directeur d'académie</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Message / Besoins
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-3 text-white placeholder-gray-500 focus:border-[#00d4ff] focus:outline-none"
                placeholder="Décrivez vos besoins, posez vos questions..."
              />
            </div>

            <Button type="submit" variant="primary" className="w-full text-base py-4">
              Envoyer le message
            </Button>
          </form>
        )}

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Vous préférez nous appeler ?</p>
          <p className="text-lg text-[#00d4ff]">info@vane-solutions.com</p>
        </div>
      </section>
    </div>
  );
}

