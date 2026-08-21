"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ARSENAL } from "@/lib/ideas-data";

/* ─── Reveal ─── */
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── Counter animation ─── */
function AnimatedNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <span className="tabular-nums">
      {value}<span className="text-[#c9a94e]">{suffix}</span>
    </span>
  );
}

/* ─── Arsenal Card (melhorado) ─── */
function ArsenalCard({ item, index }: { item: (typeof ARSENAL)[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.04 }}
    >
      <div
        onClick={() => setOpen(!open)}
        className={`cursor-pointer rounded-2xl transition-all duration-500 relative overflow-hidden group ${
          open
            ? "bg-[#111] border-2 border-[#c9a94e]/40 shadow-[0_4px_80px_rgba(201,169,78,0.08)]"
            : "bg-[#0c0c0c] border border-[#1a1a1a] hover:border-[#c9a94e]/25 hover:shadow-[0_4px_40px_rgba(201,169,78,0.03)]"
        }`}
      >
        {/* Ambient glow on hover */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#c9a94e]/[0.04] blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        <div className="relative z-10 p-7 md:p-9">
          {/* Header row */}
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-[10px] font-mono font-bold text-[#c9a94e]/40 tracking-wider">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="font-sans text-lg md:text-xl font-bold text-[#e8e2d4] tracking-tight truncate">
                  {item.nome}
                </h4>
              </div>
              <p className="text-sm md:text-base text-[#e8e2d4]/70 leading-snug">
                {item.subtitulo}
              </p>
            </div>
            <motion.div
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              className="w-8 h-8 rounded-full border border-[#c9a94e]/30 flex items-center justify-center shrink-0 text-[#c9a94e]/60 text-lg group-hover:border-[#c9a94e]/60 transition-colors"
            >
              +
            </motion.div>
          </div>

          {/* Problem hook — visible collapsed */}
          <p className="mt-4 text-sm text-[#e8e2d4]/40 leading-relaxed">
            {item.problema_que_resolve}
          </p>

          {/* Expanded content */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-7 mt-7 border-t border-[#1a1a1a] grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left column */}
                  <div className="space-y-6">
                    <div>
                      <h5 className="text-[10px] uppercase tracking-[0.25em] text-[#c9a94e] mb-2 font-bold">
                        O que você ganha
                      </h5>
                      <p className="text-sm text-[#e8e2d4]/75 leading-relaxed">{item.resultado}</p>
                    </div>
                    <div>
                      <h5 className="text-[10px] uppercase tracking-[0.25em] text-[#c9a94e] mb-2 font-bold">
                        Seu esforço: quase zero
                      </h5>
                      <p className="text-sm text-[#e8e2d4]/55 leading-relaxed">{item.como_funciona}</p>
                    </div>
                  </div>

                  {/* Right column */}
                  <div>
                    <h5 className="text-[10px] uppercase tracking-[0.25em] text-[#c9a94e] mb-3 font-bold">
                      Resultados concretos
                    </h5>
                    <ul className="space-y-2">
                      {item.beneficios.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#e8e2d4]/65">
                          <span className="text-[#c9a94e] mt-0.5 shrink-0 text-xs">✓</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.ideal_para.map((tag) => (
                        <span key={tag} className="text-[10px] bg-[#c9a94e]/8 text-[#c9a94e]/70 px-2.5 py-1 rounded-full border border-[#c9a94e]/15">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-[#1a1a1a]">
                  <a
                    href={`https://wa.me/5516999942889?text=Eduardo%2C%20tenho%20interesse%20em%3A%20${encodeURIComponent(item.nome)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-3 bg-[#c9a94e] text-[#0a0a0a] px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full hover:shadow-[0_0_30px_rgba(201,169,78,0.2)] hover:scale-[1.02] transition-all duration-300"
                  >
                    {item.cta} →
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN
   ═══════════════════════════════════════════════════════════════ */
export function IdeasPage(): React.JSX.Element {
  const ctaUrl = "https://wa.me/5516999942889?text=Eduardo%2C%20quero%20uma%20sess%C3%A3o%20de%20estrat%C3%A9gia%20pra%20minha%20marca.";

  return (
    <main className="w-full bg-[#0a0a0a] text-[#e8e2d4] overflow-hidden selection:bg-[#c9a94e]/20 selection:text-[#e8e2d4]">

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[100svh] w-full flex items-center justify-center px-6 py-20">
        {/* Video BG */}
        <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover opacity-[0.12]" poster="/media/hero-poster.png">
          <source src="/videos/directed/rodeio-fest-2026-directed-web.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/30 to-[#0a0a0a]" />

        {/* Cinematic grain overlay */}
        <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

        {/* Golden glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#c9a94e]/[0.025] blur-[150px]" />

        <div className="relative z-10 text-center max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#c9a94e]/80 mb-10 font-medium"
          >
            Para quem é bom demais pra parecer amador
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold leading-[0.9] tracking-[-0.02em]"
          >
            SEUS CLIENTES ESTÃO
            <br />
            ESCOLHENDO O CONCORRENTE
            <br />
            <span className="text-[#c9a94e]">QUE APARECE MELHOR.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-10 text-sm md:text-lg text-[#e8e2d4]/50 max-w-2xl mx-auto leading-relaxed"
          >
            Eu transformo a sua operação em conteúdo cinematográfico que
            <span className="text-[#e8e2d4]/90"> constrói autoridade</span>,
            <span className="text-[#e8e2d4]/90"> justifica seu preço</span> e
            <span className="text-[#e8e2d4]/90"> vende por você 24h por dia</span>.
            <br />
            <span className="text-[#e8e2d4]/40 text-sm">Você não faz nada. Eu faço tudo.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#c9a94e] text-[#0a0a0a] px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] rounded-full hover:shadow-[0_0_50px_rgba(201,169,78,0.25)] transition-all duration-300"
            >
              <span className="relative z-10">Sessão de estratégia gratuita →</span>
            </a>
            <a
              href="#arsenal"
              className="text-[#e8e2d4]/40 hover:text-[#c9a94e] text-xs uppercase tracking-[0.25em] transition-colors"
            >
              Ver arsenal de vendas ↓
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-[#e8e2d4]/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-[#c9a94e]/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ NÚMEROS (social proof rápida) ═══ */}
      <section className="w-full px-6 py-16 border-t border-[#1a1a1a]">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { n: "7", s: " dias", label: "do briefing à entrega" },
                { n: "1-2", s: "h", label: "é tudo que você gasta" },
                { n: "10", s: "+", label: "conteúdos por gravação" },
                { n: "0", s: "", label: "roteiros pra você escrever" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="font-sans text-3xl md:text-4xl font-bold text-[#c9a94e]">
                    <AnimatedNumber value={stat.n} suffix={stat.s} />
                  </p>
                  <p className="mt-2 text-xs text-[#e8e2d4]/40 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ A DOR ═══ */}
      <section className="w-full px-6 py-24 md:py-32 border-t border-[#1a1a1a]">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-sans text-2xl md:text-4xl font-bold leading-[1.1]">
              Produzir conteúdo não deveria ser
              <span className="text-[#c9a94e]"> o seu segundo emprego.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <div className="space-y-4">
              {[
                "Não tem tempo pra pensar em roteiro toda semana.",
                "Odeia gravar a mesma fala 15 vezes até ficar 'bom'.",
                "Já contratou alguém que entregou vídeo genérico com trilha de banco de dados.",
                "Seu Instagram está parado enquanto o concorrente com metade da sua competência aparece mais.",
                "Sabe que precisa — mas não consegue encaixar isso na rotina.",
              ].map((frase, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="flex items-start gap-3 py-3 border-b border-[#1a1a1a] last:border-0"
                >
                  <span className="text-[#c9a94e]/40 shrink-0 mt-0.5 text-xs">✕</span>
                  <p className="text-sm md:text-base text-[#e8e2d4]/55">{frase}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.4} className="mt-14">
            <div className="p-8 md:p-10 rounded-2xl bg-gradient-to-br from-[#0f0f0f] to-[#111] border border-[#c9a94e]/15">
              <p className="text-xs uppercase tracking-[0.3em] text-[#c9a94e]/60 mb-4">A proposta</p>
              <h3 className="font-sans text-xl md:text-3xl font-bold leading-[1.1]">
                Você foca na operação.
              </h3>
              <h3 className="mt-1 font-sans text-xl md:text-3xl font-bold leading-[1.1] text-[#c9a94e]">
                Eu faço sua marca vender enquanto você trabalha.
              </h3>
              <p className="mt-5 text-sm text-[#e8e2d4]/50 leading-relaxed max-w-xl">
                100% da dor de cabeça criativa é minha. Direção, roteiro, iluminação, captação, edição.
                Você só precisa aparecer 1-2h (ou nem isso) e colher os resultados.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ PROCESSO (7 dias) ═══ */}
      <section className="w-full px-6 py-24 md:py-32 border-t border-[#1a1a1a]">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="flex items-baseline gap-4 flex-wrap">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a94e] font-bold">O processo</p>
              <div className="h-px flex-1 bg-[#1a1a1a]" />
            </div>
            <h2 className="mt-6 font-sans text-2xl md:text-4xl font-bold">
              Do zero ao conteúdo pronto.
              <span className="text-[#c9a94e]"> Em 7 dias.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { n: "01", t: "Estratégia", d: "Conversa de 30 min. Eu entendo seu negócio e descubro qual conteúdo vai gerar mais resultado agora.", tag: "Dia 1", icon: "🎯" },
              { n: "02", t: "Conceito", d: "Você recebe a ideia, referência visual e roteiro. Aprova com um 'sim' no WhatsApp.", tag: "Dia 2-3", icon: "💡" },
              { n: "03", t: "Produção", d: "Eu dirijo, capto, ilumino, gravo. Você aparece 1-2h. O resto é comigo.", tag: "Dia 4-5", icon: "🎬" },
              { n: "04", t: "Entrega", d: "Edição cinematográfica, cor, som, legenda. Pronto pra postar. Só dar publish.", tag: "Dia 7", icon: "✅" },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="h-full p-6 rounded-xl border border-[#1a1a1a] bg-[#0c0c0c] hover:border-[#c9a94e]/20 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">{s.icon}</span>
                    <span className="text-[10px] font-mono text-[#c9a94e]/30">{s.n}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#e8e2d4] mb-2">{s.t}</h4>
                  <p className="text-xs text-[#e8e2d4]/45 leading-relaxed">{s.d}</p>
                  <span className="inline-block mt-4 text-[10px] bg-[#c9a94e]/8 text-[#c9a94e]/70 px-2.5 py-1 rounded-full border border-[#c9a94e]/15 font-medium">{s.tag}</span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Video prova */}
          <Reveal delay={0.2} className="mt-12">
            <div className="overflow-hidden rounded-xl border border-[#1a1a1a] bg-[#0c0c0c]">
              <video autoPlay loop muted playsInline className="w-full aspect-[21/9] object-cover" poster="/media/hero-poster.png">
                <source src="/videos/directed/rodeio-fest-2026-directed-web.mp4" type="video/mp4" />
              </video>
              <div className="px-5 py-4 flex items-center justify-between border-t border-[#1a1a1a]">
                <div>
                  <p className="text-xs font-medium">São Carlos Rodeio Fest 2026</p>
                  <p className="text-[10px] text-[#e8e2d4]/30 mt-0.5">Cobertura · Aftermovie · Direção criativa</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] text-[#c9a94e]/80 bg-[#c9a94e]/8 px-2.5 py-1 rounded-full border border-[#c9a94e]/15">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-[#c9a94e]" />
                  Produção recente
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ ARSENAL ═══ */}
      <section id="arsenal" className="w-full px-6 py-24 md:py-32 border-t border-[#1a1a1a]">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-14">
            <div className="flex items-baseline gap-4 flex-wrap">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a94e] font-bold">Arsenal de vendas</p>
              <div className="h-px flex-1 bg-[#1a1a1a]" />
            </div>
            <h2 className="mt-6 font-sans text-2xl md:text-4xl font-bold">
              10 formatos que vendem por você.
            </h2>
            <p className="mt-3 text-sm text-[#e8e2d4]/40 max-w-xl">
              Não são "ideias de conteúdo". São ativos projetados pra resolver problemas reais do seu negócio. Clique pra ver como cada um funciona.
            </p>
          </Reveal>

          <div className="space-y-3">
            {ARSENAL.map((item, i) => (
              <ArsenalCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OFERTA ═══ */}
      <section className="w-full px-6 py-24 md:py-36 border-t border-[#1a1a1a] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c9a94e]/[0.015] to-transparent pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a94e] mb-6 font-bold">Primeiro passo</p>
            <h2 className="font-sans text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.05]">
              Sessão de estratégia.
              <br />
              <span className="text-[#c9a94e]">30 min. Gratuita. Sem compromisso.</span>
            </h2>
            <p className="mt-8 text-sm md:text-base text-[#e8e2d4]/50 max-w-lg mx-auto leading-relaxed">
              Eu analiso o momento da sua empresa e desenho qual formato vai gerar mais resultado nos próximos 30 dias.
              Se não fizer sentido, você sai sem gastar nada.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10">
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#c9a94e] text-[#0a0a0a] px-8 py-5 text-sm font-bold uppercase tracking-[0.15em] rounded-full hover:shadow-[0_0_60px_rgba(201,169,78,0.2)] hover:scale-[1.02] transition-all duration-300"
              >
                Agendar minha sessão →
              </a>
            </div>
            <p className="mt-5 text-[10px] text-[#e8e2d4]/25 uppercase tracking-wider">
              WhatsApp ou videocall · sem formulário · sem enrolação
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══ FECHAMENTO ═══ */}
      <section className="w-full px-6 py-28 md:py-40 border-t border-[#1a1a1a] relative">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[#c9a94e]/[0.02] blur-[120px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-sans text-3xl md:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight">
              Sua marca já é boa.
              <br />
              <span className="text-[#c9a94e]">Falta o mundo saber disso.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10">
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#c9a94e] text-[#0a0a0a] px-10 py-6 text-base font-bold uppercase tracking-[0.15em] rounded-full hover:shadow-[0_0_60px_rgba(201,169,78,0.2)] hover:scale-[1.02] transition-all duration-300"
              >
                Falar agora →
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <p className="mt-10 text-[10px] text-[#e8e2d4]/20 uppercase tracking-[0.3em]">
              Eduardo Magon · Direção criativa & audiovisual · São Carlos, SP
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
