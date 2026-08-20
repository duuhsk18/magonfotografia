import React from "react";

import { MANIFESTO } from "@/lib/apresentacao-data";

/**
 * SectionManifesto — bloco de posicionamento.
 *
 * Estrutura:
 *   - Eyebrow pequeno ("Por que existimos.").
 *   - Parágrafo com o MANIFESTO institucional (lib/apresentacao-data).
 *   - Fundo claro/neutro (warm-white), contraste alto com a hero (charcoal).
 *
 * Tom editorial: humano, direto, prova real. Texto vem do dado único.
 */
export function SectionManifesto(): React.JSX.Element {
  return <SectionManifestoDefault />;
}

export default function SectionManifestoDefault(): React.JSX.Element {
  return (
    <section
      id="manifesto"
      className="relative w-full bg-warm-white py-24 text-charcoal md:py-32"
    >
      <div className="mx-auto max-w-3xl px-6">
        <p className="micro-label mb-8 text-charcoal/60">[ Por que existimos ]</p>

        <h2 className="sr-only">Manifesto Magon Fotografia</h2>

        <p className="font-sans text-lg font-normal leading-relaxed text-charcoal/85 md:text-xl">
          {MANIFESTO}
        </p>
      </div>
    </section>
  );
}
