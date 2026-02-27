"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    childName: "",
    childAge: "",
    childTikTok: "",
    invoice: null as File | null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData({ ...formData, invoice: file });
    setFileName(file ? file.name : "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-[#1a0030] to-black py-20 px-4">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#fe2c55] opacity-20 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#69c9d0] opacity-20 rounded-full blur-3xl translate-y-1/2" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6 backdrop-blur-sm">
            <span className="text-[#fe2c55]">●</span>
            <span className="text-gray-300">Presentado por Mall del Norte</span>
          </div>

          {/* TikTok-style logo */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" fill="white"/>
            </svg>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight">
              <span className="text-white">Creators</span>
              <span className="text-[#fe2c55]"> Camp</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            El taller de creación de contenido para la próxima generación
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Inscribí a tu hijo/a en el Creators Camp de Mall del Norte y que aprenda a crear contenido real para TikTok con técnicas profesionales.
          </p>

          <a
            href="#inscripcion"
            className="inline-block bg-[#fe2c55] hover:bg-[#e0253f] text-white font-bold text-lg px-10 py-4 rounded-full transition-all duration-200 shadow-lg shadow-[#fe2c55]/30 hover:shadow-[#fe2c55]/50 hover:scale-105"
          >
            ¡Inscribir ahora!
          </a>
        </div>
      </section>

      {/* WHAT IS IT */}
      <section className="py-20 px-4 bg-[#0d0d0d]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Qué es el <span className="text-[#fe2c55]">Creators Camp</span>?
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Un campamento intensivo donde los jóvenes aprenden a crear contenido auténtico para TikTok. Al finalizar cada clase, los participantes podrán aplicar en tiempo real las técnicas aprendidas usando un <strong className="text-white">filtro exclusivo de TikTok</strong> desarrollado especialmente para esta iniciativa.
          </p>
        </div>

        {/* Features */}
        <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🎬",
              title: "Aprende creando",
              desc: "Técnicas reales de creación de contenido aplicadas desde el primer día.",
            },
            {
              icon: "✨",
              title: "Filtro exclusivo TikTok",
              desc: "Un filtro único desarrollado para que los participantes generen contenido al finalizar cada clase.",
            },
            {
              icon: "🏆",
              title: "Respaldado por Mall del Norte",
              desc: "Una experiencia profesional que impulsa el talento joven de nuestra comunidad.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#fe2c55]/40 transition-colors"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            ¿Cómo me <span className="text-[#69c9d0]">inscribo</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Completá el formulario",
                desc: "Ingresá los datos del participante y del padre/tutor.",
                color: "text-[#fe2c55]",
              },
              {
                step: "02",
                title: "Adjuntá tu factura",
                desc: "Subí la factura de consumo requerida para validar tu inscripción.",
                color: "text-[#69c9d0]",
              },
              {
                step: "03",
                title: "¡Listo!",
                desc: "Recibirás la confirmación y todos los detalles del campamento.",
                color: "text-[#fe2c55]",
              },
            ].map((s) => (
              <div key={s.step} className="flex flex-col items-center text-center">
                <div className={`text-6xl font-black ${s.color} opacity-30 mb-2`}>{s.step}</div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="inscripcion" className="py-20 px-4 bg-gradient-to-b from-[#0d0d0d] to-black">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Formulario de <span className="text-[#fe2c55]">Inscripción</span>
            </h2>
            <p className="text-gray-400">Completá los datos para reservar el lugar de tu hijo/a.</p>
          </div>

          {submitted ? (
            <div className="bg-white/5 border border-[#69c9d0]/40 rounded-2xl p-10 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold mb-2 text-[#69c9d0]">¡Inscripción recibida!</h3>
              <p className="text-gray-400">
                Gracias por inscribir a tu hijo/a en el Creators Camp. Nos pondremos en contacto pronto con todos los detalles.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6"
            >
              {/* Parent section */}
              <div>
                <h3 className="text-sm font-semibold text-[#69c9d0] uppercase tracking-widest mb-4">
                  Datos del padre / tutor
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Nombre completo *</label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      value={formData.parentName}
                      onChange={handleChange}
                      placeholder="Ej: María González"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fe2c55] transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Email *</label>
                      <input
                        type="email"
                        name="parentEmail"
                        required
                        value={formData.parentEmail}
                        onChange={handleChange}
                        placeholder="correo@ejemplo.com"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fe2c55] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Teléfono *</label>
                      <input
                        type="tel"
                        name="parentPhone"
                        required
                        value={formData.parentPhone}
                        onChange={handleChange}
                        placeholder="+54 9 11 1234-5678"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fe2c55] transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Child section */}
              <div>
                <h3 className="text-sm font-semibold text-[#fe2c55] uppercase tracking-widest mb-4">
                  Datos del participante
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Nombre completo *</label>
                    <input
                      type="text"
                      name="childName"
                      required
                      value={formData.childName}
                      onChange={handleChange}
                      placeholder="Nombre del participante"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fe2c55] transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Edad *</label>
                      <select
                        name="childAge"
                        required
                        value={formData.childAge}
                        onChange={handleChange}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#fe2c55] transition-colors appearance-none"
                      >
                        <option value="" className="bg-black">Seleccioná la edad</option>
                        {Array.from({ length: 10 }, (_, i) => i + 8).map((age) => (
                          <option key={age} value={age} className="bg-black">
                            {age} años
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Usuario de TikTok</label>
                      <input
                        type="text"
                        name="childTikTok"
                        value={formData.childTikTok}
                        onChange={handleChange}
                        placeholder="@usuario"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#fe2c55] transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Invoice upload */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
                  Factura de consumo
                </h3>
                <label className="block cursor-pointer">
                  <div className="border-2 border-dashed border-white/20 hover:border-[#fe2c55]/60 rounded-xl p-6 text-center transition-colors">
                    <div className="text-3xl mb-2">📎</div>
                    {fileName ? (
                      <p className="text-[#69c9d0] font-medium">{fileName}</p>
                    ) : (
                      <>
                        <p className="text-gray-400 text-sm">
                          Hacé clic para adjuntar tu factura
                        </p>
                        <p className="text-gray-600 text-xs mt-1">PDF, JPG o PNG — máx. 10MB</p>
                      </>
                    )}
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFile}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#fe2c55] hover:bg-[#e0253f] text-white font-bold text-lg py-4 rounded-xl transition-all duration-200 shadow-lg shadow-[#fe2c55]/20 hover:shadow-[#fe2c55]/40 hover:scale-[1.02]"
              >
                Enviar inscripción →
              </button>

              <p className="text-center text-gray-600 text-xs">
                Al enviar, aceptás los términos y condiciones del Creators Camp de Mall del Norte.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-4 border-t border-white/10 bg-black">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[#fe2c55] font-black text-lg">Creators Camp</span>
            <span className="text-gray-600">×</span>
            <span className="text-gray-400 text-sm">Mall del Norte</span>
          </div>
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Mall del Norte. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
