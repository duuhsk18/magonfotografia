"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP = "5516999942889";

interface FormData {
  nome: string;
  negocio: string;
  instagram: string;
  incomoda: string;
  objetivo: string;
  produz_conteudo: string;
  referencia: string;
  disponibilidade: string;
}

const INITIAL: FormData = {
  nome: "",
  negocio: "",
  instagram: "",
  incomoda: "",
  objetivo: "",
  produz_conteudo: "",
  referencia: "",
  disponibilidade: "",
};

/* ─── Steps ─── */
const steps = [
  { id: "intro" },
  { id: "nome" },
  { id: "negocio" },
  { id: "incomoda" },
  { id: "objetivo" },
  { id: "produz" },
  { id: "referencia" },
  { id: "disponibilidade" },
  { id: "fim" },
];

export function BriefingForm(): React.JSX.Element {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL);
  const [enviado, setEnviado] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const update = (field: keyof FormData, value: string) => {
    setData((d) => ({ ...d, [field]: value }));
  };

  const enviarWhatsApp = () => {
    const msg = `*Briefing — ${data.nome}*

📍 Negócio: ${data.negocio}
📱 Instagram: ${data.instagram || "não informou"}

❌ O que incomoda: ${data.incomoda}
🎯 Objetivo 30 dias: ${data.objetivo}
🎬 Produz conteúdo hoje: ${data.produz_conteudo}
🔗 Referência: ${data.referencia || "nenhuma"}
📅 Disponibilidade: ${data.disponibilidade}`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${WHATSAPP}?text=${encoded}`, "_blank");
    setEnviado(true);
  };

  const progress = Math.round((step / (steps.length - 1)) * 100);

  return (
    <main className="min-h-[100svh] w-full bg-[#0a0a0a] text-[#e8e2d4] flex flex-col">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-[#1a1a1a]">
        <motion.div
          className="h-full bg-[#c9a94e]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {/* ═══ STEP 0: INTRO ═══ */}
              {step === 0 && (
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-[#c9a94e] mb-6">
                    Leva menos de 5 minutos
                  </p>
                  <h1 className="font-sans text-3xl md:text-5xl font-bold leading-[1.05]">
                    Me conta um pouco
                    <br />
                    <span className="text-[#c9a94e]">sobre o seu negócio.</span>
                  </h1>
                  <p className="mt-6 text-sm md:text-base text-[#e8e2d4]/50 leading-relaxed max-w-md mx-auto">
                    Responde essas perguntas rápidas pra eu entender seu momento e já chegar na conversa com ideias prontas pra você.
                  </p>
                  <button
                    onClick={next}
                    className="mt-10 bg-[#c9a94e] text-[#0a0a0a] px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] rounded-full hover:scale-105 transition-transform"
                  >
                    Começar →
                  </button>
                </div>
              )}

              {/* ═══ STEP 1: NOME ═══ */}
              {step === 1 && (
                <div>
                  <Label num="01" text="Qual é o seu nome?" />
                  <input
                    type="text"
                    value={data.nome}
                    onChange={(e) => update("nome", e.target.value)}
                    placeholder="Ex: Amanda Marcondes"
                    className="input-field"
                    autoFocus
                  />
                  <div className="mt-4">
                    <Label num="" text="Qual o @ do Instagram do negócio? (opcional)" sub />
                    <input
                      type="text"
                      value={data.instagram}
                      onChange={(e) => update("instagram", e.target.value)}
                      placeholder="Ex: @meuespaco"
                      className="input-field mt-2"
                    />
                  </div>
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.nome} />
                </div>
              )}

              {/* ═══ STEP 2: NEGÓCIO ═══ */}
              {step === 2 && (
                <div>
                  <Label num="02" text="Me fala sobre o seu negócio em 1-2 frases." />
                  <p className="text-xs text-[#e8e2d4]/40 mb-4">O que você faz, pra quem, e onde fica.</p>
                  <textarea
                    value={data.negocio}
                    onChange={(e) => update("negocio", e.target.value)}
                    placeholder="Ex: Tenho um estúdio de pilates em São Carlos, atendo mulheres de 25-50 anos..."
                    className="input-field min-h-[120px] resize-none"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.negocio} />
                </div>
              )}

              {/* ═══ STEP 3: O QUE INCOMODA ═══ */}
              {step === 3 && (
                <div>
                  <Label num="03" text="O que mais te incomoda sobre a imagem/presença da sua marca hoje?" />
                  <textarea
                    value={data.incomoda}
                    onChange={(e) => update("incomoda", e.target.value)}
                    placeholder="Ex: Meu Instagram está parado há meses, não tenho fotos profissionais, os concorrentes parecem mais profissionais..."
                    className="input-field min-h-[120px] resize-none"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.incomoda} />
                </div>
              )}

              {/* ═══ STEP 4: OBJETIVO ═══ */}
              {step === 4 && (
                <div>
                  <Label num="04" text="Se eu pudesse resolver UMA coisa nos próximos 30 dias, qual seria?" />
                  <div className="space-y-3 mt-4">
                    {[
                      "Ter conteúdo profissional no ar (parar de parecer amador)",
                      "Atrair mais clientes pelas redes",
                      "Mostrar meu trabalho de forma que justifique meu preço",
                      "Ter presença consistente sem precisar pensar toda semana",
                      "Outro (vou escrever)",
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => update("objetivo", opt)}
                        className={`w-full text-left px-5 py-4 rounded-xl border text-sm transition-all ${
                          data.objetivo === opt
                            ? "border-[#c9a94e] bg-[#c9a94e]/10 text-[#e8e2d4]"
                            : "border-[#1a1a1a] bg-[#0c0c0c] text-[#e8e2d4]/60 hover:border-[#c9a94e]/30"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {data.objetivo === "Outro (vou escrever)" && (
                    <input
                      type="text"
                      value={data.objetivo.startsWith("Outro") ? "" : data.objetivo}
                      onChange={(e) => update("objetivo", e.target.value)}
                      placeholder="Escreve aqui..."
                      className="input-field mt-4"
                      autoFocus
                    />
                  )}
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.objetivo} />
                </div>
              )}

              {/* ═══ STEP 5: PRODUZ CONTEÚDO ═══ */}
              {step === 5 && (
                <div>
                  <Label num="05" text="Você produz conteúdo hoje?" />
                  <div className="space-y-3 mt-4">
                    {[
                      "Não. Meu perfil está parado",
                      "Sim, mas faço tudo sozinho(a) e fica amador",
                      "Sim, já contratei alguém mas não gostei do resultado",
                      "Sim, tenho alguém fazendo mas quero elevar a qualidade",
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => { update("produz_conteudo", opt); }}
                        className={`w-full text-left px-5 py-4 rounded-xl border text-sm transition-all ${
                          data.produz_conteudo === opt
                            ? "border-[#c9a94e] bg-[#c9a94e]/10 text-[#e8e2d4]"
                            : "border-[#1a1a1a] bg-[#0c0c0c] text-[#e8e2d4]/60 hover:border-[#c9a94e]/30"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.produz_conteudo} />
                </div>
              )}

              {/* ═══ STEP 6: REFERÊNCIA ═══ */}
              {step === 6 && (
                <div>
                  <Label num="06" text="Tem alguma marca/perfil que você admira o visual? (opcional)" />
                  <p className="text-xs text-[#e8e2d4]/40 mb-4">Pode ser um @ de Instagram, um site, um vídeo que viu e gostou.</p>
                  <input
                    type="text"
                    value={data.referencia}
                    onChange={(e) => update("referencia", e.target.value)}
                    placeholder="Ex: @fulano, www.site.com, ou 'não tenho'"
                    className="input-field"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={false} />
                </div>
              )}

              {/* ═══ STEP 7: DISPONIBILIDADE ═══ */}
              {step === 7 && (
                <div>
                  <Label num="07" text="Quando fica bom pra gente conversar 30 min?" />
                  <p className="text-xs text-[#e8e2d4]/40 mb-4">Pode ser call, café, ou visita. Me dá 2-3 opções de dia/horário.</p>
                  <textarea
                    value={data.disponibilidade}
                    onChange={(e) => update("disponibilidade", e.target.value)}
                    placeholder="Ex: Semana que vem, terça ou quinta à tarde..."
                    className="input-field min-h-[100px] resize-none"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.disponibilidade} nextLabel="Finalizar" />
                </div>
              )}

              {/* ═══ STEP 8: FIM ═══ */}
              {step === 8 && !enviado && (
                <div className="text-center">
                  <div className="text-5xl mb-6">✓</div>
                  <h2 className="font-sans text-2xl md:text-4xl font-bold">
                    Pronto, <span className="text-[#c9a94e]">{data.nome.split(" ")[0]}</span>!
                  </h2>
                  <p className="mt-4 text-sm text-[#e8e2d4]/50 leading-relaxed max-w-md mx-auto">
                    Vou analisar suas respostas e já volto com ideias prontas pro seu negócio. Clica no botão abaixo pra me enviar direto no WhatsApp.
                  </p>

                  {/* Resumo */}
                  <div className="mt-8 text-left p-6 rounded-xl bg-[#0c0c0c] border border-[#1a1a1a] text-sm space-y-2">
                    <p className="text-[#e8e2d4]/40"><span className="text-[#c9a94e]">Nome:</span> {data.nome}</p>
                    <p className="text-[#e8e2d4]/40"><span className="text-[#c9a94e]">Negócio:</span> {data.negocio.slice(0, 60)}...</p>
                    <p className="text-[#e8e2d4]/40"><span className="text-[#c9a94e]">Objetivo:</span> {data.objetivo}</p>
                    <p className="text-[#e8e2d4]/40"><span className="text-[#c9a94e]">Disponibilidade:</span> {data.disponibilidade}</p>
                  </div>

                  <button
                    onClick={enviarWhatsApp}
                    className="mt-8 bg-[#c9a94e] text-[#0a0a0a] px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_rgba(201,169,78,0.15)]"
                  >
                    Enviar no WhatsApp →
                  </button>
                  <p className="mt-3 text-[10px] text-[#e8e2d4]/25">
                    Abre o WhatsApp com as respostas prontas. Só dar enviar.
                  </p>
                </div>
              )}

              {/* ═══ ENVIADO ═══ */}
              {enviado && (
                <div className="text-center">
                  <div className="text-5xl mb-6">🎬</div>
                  <h2 className="font-sans text-2xl md:text-3xl font-bold">
                    Enviado! Vou analisar e te retorno em breve.
                  </h2>
                  <p className="mt-4 text-sm text-[#e8e2d4]/50">
                    Obrigado pelo tempo, {data.nome.split(" ")[0]}. Falo com você em breve.
                  </p>
                  <a
                    href="/apresentacao"
                    className="inline-block mt-8 text-xs text-[#c9a94e]/70 hover:text-[#c9a94e] uppercase tracking-[0.2em] transition-colors"
                  >
                    ← Ver o que eu faço
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer credit */}
      <div className="py-4 text-center">
        <p className="text-[9px] text-[#e8e2d4]/15 uppercase tracking-[0.3em]">
          Eduardo Magon · Direção criativa & audiovisual
        </p>
      </div>

      {/* Global styles for form */}
      <style jsx global>{`
        .input-field {
          width: 100%;
          background: #0c0c0c;
          border: 1px solid #1a1a1a;
          border-radius: 12px;
          padding: 16px 20px;
          font-size: 14px;
          color: #e8e2d4;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-field:focus {
          border-color: #c9a94e;
        }
        .input-field::placeholder {
          color: rgba(232, 226, 212, 0.25);
        }
      `}</style>
    </main>
  );
}

/* ─── Subcomponents ─── */
function Label({ num, text, sub }: { num: string; text: string; sub?: boolean }) {
  return (
    <div className={sub ? "mt-0" : "mb-4"}>
      {num && (
        <span className="text-[10px] font-mono text-[#c9a94e]/50 tracking-wider mr-2">
          {num}
        </span>
      )}
      <h2 className={`inline font-sans font-bold ${sub ? "text-sm text-[#e8e2d4]/60" : "text-xl md:text-2xl text-[#e8e2d4]"}`}>
        {text}
      </h2>
    </div>
  );
}

function NavButtons({ onNext, onPrev, disabled, nextLabel = "Próximo" }: { onNext: () => void; onPrev: () => void; disabled: boolean; nextLabel?: string }) {
  return (
    <div className="mt-8 flex items-center justify-between">
      <button
        onClick={onPrev}
        className="text-xs text-[#e8e2d4]/40 hover:text-[#e8e2d4] uppercase tracking-wider transition-colors"
      >
        ← Voltar
      </button>
      <button
        onClick={onNext}
        disabled={disabled}
        className={`px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] rounded-full transition-all ${
          disabled
            ? "bg-[#1a1a1a] text-[#e8e2d4]/20 cursor-not-allowed"
            : "bg-[#c9a94e] text-[#0a0a0a] hover:scale-105"
        }`}
      >
        {nextLabel} →
      </button>
    </div>
  );
}
