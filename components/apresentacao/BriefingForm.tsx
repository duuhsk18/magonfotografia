"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP = "5516999942889";

interface FormData {
  nome: string;
  negocio: string;
  momento: string;
  sonho: string;
  horario: string;
}

const INITIAL: FormData = {
  nome: "",
  negocio: "",
  momento: "",
  sonho: "",
  horario: "",
};

export function BriefingForm(): React.JSX.Element {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL);
  const [enviado, setEnviado] = useState(false);

  const totalSteps = 6; // intro + 4 perguntas + fim
  const next = () => setStep((s) => Math.min(s + 1, totalSteps - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const update = (field: keyof FormData, value: string) => setData((d) => ({ ...d, [field]: value }));

  const progress = Math.round((step / (totalSteps - 1)) * 100);

  const enviarWhatsApp = () => {
    const msg = `Oi Eduardo! Preenchi o briefing:

*${data.nome}*
📍 ${data.negocio}

💬 Momento atual:
${data.momento}

🎯 O que eu quero:
${data.sonho}

📅 Melhor horário:
${data.horario}`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setEnviado(true);
  };

  return (
    <main className="min-h-[100svh] w-full bg-[#0a0a0a] text-[#e8e2d4] flex flex-col">
      {/* Progress */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-[#1a1a1a]">
        <motion.div className="h-full bg-[#c9a94e]" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >

              {/* ═══ INTRO ═══ */}
              {step === 0 && (
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-[#c9a94e] mb-8">
                    4 perguntas · menos de 3 minutos
                  </p>
                  <h1 className="font-sans text-3xl md:text-4xl font-bold leading-[1.1]">
                    Me conta um pouco sobre você
                    <span className="text-[#c9a94e]">.</span>
                  </h1>
                  <p className="mt-6 text-sm text-[#e8e2d4]/45 leading-relaxed max-w-sm mx-auto">
                    Pra eu já chegar na conversa sabendo como te ajudar. Sem pressão, sem compromisso.
                  </p>
                  <button
                    onClick={next}
                    className="mt-10 bg-[#c9a94e] text-[#0a0a0a] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] rounded-full hover:scale-105 transition-transform"
                  >
                    Bora →
                  </button>
                </div>
              )}

              {/* ═══ 1: NOME + NEGÓCIO ═══ */}
              {step === 1 && (
                <div>
                  <Question text="Seu nome e o que você faz:" />
                  <input
                    type="text"
                    value={data.nome}
                    onChange={(e) => update("nome", e.target.value)}
                    placeholder="Seu nome"
                    className="input-field"
                    autoFocus
                  />
                  <textarea
                    value={data.negocio}
                    onChange={(e) => update("negocio", e.target.value)}
                    placeholder="Me conta o que você faz, tipo: 'Tenho um estúdio de pilates em São Carlos' ou 'Sou fisioterapeuta e atendo em domicílio'"
                    className="input-field mt-4 min-h-[100px] resize-none"
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.nome || !data.negocio} />
                </div>
              )}

              {/* ═══ 2: MOMENTO ═══ */}
              {step === 2 && (
                <div>
                  <Question text="Como está a situação hoje com conteúdo e imagem?" />
                  <p className="text-xs text-[#e8e2d4]/35 mb-4">
                    Pode ser sincero. Tipo: "tá parado", "faço no celular", "já tentei e não gostei", "nem sei por onde começar"...
                  </p>
                  <textarea
                    value={data.momento}
                    onChange={(e) => update("momento", e.target.value)}
                    placeholder="Escreve livre aqui..."
                    className="input-field min-h-[120px] resize-none"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.momento} />
                </div>
              )}

              {/* ═══ 3: SONHO ═══ */}
              {step === 3 && (
                <div>
                  <Question text="O que te faria feliz daqui 30 dias?" />
                  <p className="text-xs text-[#e8e2d4]/35 mb-4">
                    Não precisa ser técnico. Pode ser: "ter um vídeo bonito no perfil", "parar de ter vergonha do meu Instagram", "parecer mais profissional"...
                  </p>
                  <textarea
                    value={data.sonho}
                    onChange={(e) => update("sonho", e.target.value)}
                    placeholder="Escreve livre aqui..."
                    className="input-field min-h-[120px] resize-none"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.sonho} />
                </div>
              )}

              {/* ═══ 4: HORÁRIO ═══ */}
              {step === 4 && (
                <div>
                  <Question text="Quando fica bom pra gente bater um papo de 30 min?" />
                  <p className="text-xs text-[#e8e2d4]/35 mb-4">
                    Pode ser call, WhatsApp ou café. Me dá umas opções que eu me encaixo.
                  </p>
                  <textarea
                    value={data.horario}
                    onChange={(e) => update("horario", e.target.value)}
                    placeholder="Ex: 'Semana que vem, terça ou quinta à tarde' ou 'Qualquer dia depois das 18h'"
                    className="input-field min-h-[80px] resize-none"
                    autoFocus
                  />
                  <NavButtons onNext={next} onPrev={prev} disabled={!data.horario} nextLabel="Finalizar" />
                </div>
              )}

              {/* ═══ FIM ═══ */}
              {step === 5 && !enviado && (
                <div className="text-center">
                  <div className="text-4xl mb-5">👊</div>
                  <h2 className="font-sans text-2xl md:text-3xl font-bold">
                    Pronto, <span className="text-[#c9a94e]">{data.nome.split(" ")[0]}</span>!
                  </h2>
                  <p className="mt-4 text-sm text-[#e8e2d4]/45 leading-relaxed max-w-sm mx-auto">
                    Clica no botão abaixo pra me mandar no WhatsApp. Eu vou ler, pensar em algumas ideias e te retorno rápido.
                  </p>

                  <button
                    onClick={enviarWhatsApp}
                    className="mt-8 bg-[#c9a94e] text-[#0a0a0a] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_rgba(201,169,78,0.15)]"
                  >
                    Enviar no WhatsApp →
                  </button>
                  <p className="mt-3 text-[10px] text-[#e8e2d4]/20">
                    Abre o WhatsApp com tudo pronto. Só dar enviar.
                  </p>
                </div>
              )}

              {/* ═══ ENVIADO ═══ */}
              {enviado && (
                <div className="text-center">
                  <div className="text-4xl mb-5">✅</div>
                  <h2 className="font-sans text-2xl font-bold">
                    Recebido! Te respondo em breve.
                  </h2>
                  <p className="mt-4 text-sm text-[#e8e2d4]/45">
                    Valeu, {data.nome.split(" ")[0]}. Vou analisar e volto com ideias.
                  </p>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="py-4 text-center">
        <p className="text-[9px] text-[#e8e2d4]/12 uppercase tracking-[0.3em]">
          Eduardo Magon · Direção criativa & audiovisual
        </p>
      </div>

      <style jsx global>{`
        .input-field {
          width: 100%;
          background: #0c0c0c;
          border: 1px solid #1a1a1a;
          border-radius: 12px;
          padding: 16px 20px;
          font-size: 15px;
          color: #e8e2d4;
          outline: none;
          transition: border-color 0.2s;
          line-height: 1.6;
        }
        .input-field:focus {
          border-color: #c9a94e;
        }
        .input-field::placeholder {
          color: rgba(232, 226, 212, 0.2);
        }
      `}</style>
    </main>
  );
}

/* ─── Sub-components ─── */
function Question({ text }: { text: string }) {
  return (
    <h2 className="font-sans text-xl md:text-2xl font-bold text-[#e8e2d4] mb-4 leading-tight">
      {text}
    </h2>
  );
}

function NavButtons({ onNext, onPrev, disabled, nextLabel = "Próximo" }: { onNext: () => void; onPrev: () => void; disabled: boolean; nextLabel?: string }) {
  return (
    <div className="mt-8 flex items-center justify-between">
      <button onClick={onPrev} className="text-xs text-[#e8e2d4]/30 hover:text-[#e8e2d4]/60 transition-colors">
        ← voltar
      </button>
      <button
        onClick={onNext}
        disabled={disabled}
        className={`px-6 py-3 text-sm font-bold uppercase tracking-[0.1em] rounded-full transition-all ${
          disabled
            ? "bg-[#1a1a1a] text-[#e8e2d4]/15 cursor-not-allowed"
            : "bg-[#c9a94e] text-[#0a0a0a] hover:scale-105"
        }`}
      >
        {nextLabel} →
      </button>
    </div>
  );
}
