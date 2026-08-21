# 🎬 GUIA DE CUSTOMIZAÇÃO — `/apresentacao`

## Status: LIVE COM MÍDIAS REAIS ✅

A página `/apresentacao` está funcionando 100% com imagens e vídeos reais do seu acervo.

### 📍 O que você pode customizar agora

#### 1️⃣ **PORTFÓLIO** (SectionPortfolio.tsx)
**Arquivo:** `components/apresentacao/SectionPortfolio.tsx`

Você tem um array `cases` com 6 projetos. Para trocar as imagens:

```javascript
{
  id: "expocar-1",
  titulo: "Expocar 2026",           // ← mude o nome do projeto
  segmento: "Evento • Automotivo",  // ← categoria/descrição
  pasta: "cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo",  // ← pasta de origem
  imagem: "006-mg-2061.webp",       // ← qual arquivo dentro da pasta
}
```

**Pastas disponíveis:**
- `cidade-em-foco` (9 fotos) — urbano, arquitetura
- `cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo` (109 fotos) — Expocar
- `cobertura-eventos-automobilisticos-carros-exposicoes-expocar-expor-com-logo-insta` (13 fotos) — Expocar Instagram
- `cobertura-eventos-bares-e-clubs` (6 fotos) — bares noturnos
- `cobertura-eventos-rave` (18 fotos) — raves, eventos eletrônicos
- `cobertura-eventos-workshop-joseph-pura-arte-tatto` (66 fotos) — tattoo workshop
- `retratos-adriele-fernandes-estacao-rodoviaria` (20 fotos)
- `retratos-giovana-profit-ufscar-sul` (13 fotos)
- `retratos-livia-lima-estacao` (19 fotos)
- `retratos-stephanie-lima-ufscar` (67 fotos)

**Modo edição:** Clique no botão "Editar" dentro da seção Portfólio pra ver os caminhos das imagens selecionadas.

---

#### 2️⃣ **FOTOGRAFIA** (SectionFotografia.tsx)
**Arquivo:** `components/apresentacao/SectionFotografia.tsx`

Array `allPhotos` com filtros por categoria. Você pode:
- ✅ Adicionar/remover fotos
- ✅ Trocar categorias (Pessoas, Ambientes, Eventos, Detalhes, Bastidores)
- ✅ Rearranjar a ordem

```javascript
allPhotos = [
  { cat: "Pessoas", src: "/portfolio/full/retratos-adriele-fernandes-estacao-rodoviaria/001.webp", alt: "Retrato Adriele" },
  { cat: "Ambientes", src: "/portfolio/full/cobertura-eventos-bares-e-clubs/001.webp", alt: "Bar" },
  // ...
]
```

**Categorias vigentes:**
- Pessoas (retratos)
- Ambientes (urbano, bares, workshops)
- Eventos (expocar, rave, tattoo)
- Detalhes (close-ups, composição)
- Bastidores (behind the scenes)

---

#### 3️⃣ **DRONE** (SectionDrone.tsx)
**Arquivo:** `components/apresentacao/SectionDrone.tsx`

Array `dronePhotos` com 9 imagens aéreas. Formato:
- Primeira imagem: `md:col-span-2 md:row-span-2` (grande, 16:10)
- Resto: 3 colunas (16:9 mobile, 3 desktop)

```javascript
const dronePhotos = [
  "/portfolio/full/cidade-em-foco/001-eduardo-06.webp",  // Grande
  "/portfolio/full/cidade-em-foco/002-eduardo.webp",      // Pequenas
  // ...
]
```

**Dica:** Use fotos de `cidade-em-foco/` para manter coerência com urbano/drone.

---

### 🎨 Paleta de cores (já configurada)
- **Fundo principal**: `charcoal` (#0A0A0A)
- **Fundo suave**: `charcoal-soft` (variação)
- **Texto primário**: `cream` (creme)
- **Texto secundário**: `cream/70` (70% opacidade)
- **Destaque**: `white/10`, `white/20` (overlays)

---

### 📱 Responsividade
Todas as seções ajustam:
- ✅ Mobile (375px)
- ✅ Tablet (768px)
- ✅ Desktop (1280px+)

---

## ⏭️ Próximos passos

1. **Revisar as mídias atuais** — abra a página e scroll por cada seção
2. **Selecione suas preferências** — qual foto em cada card, em qual ordem
3. **Me mande as seleções** — copie a lista de "pasta/arquivo" que você quer
4. **Faço as trocas** — edito os arrays nos componentes
5. **Deploy** — merge na `main` + Vercel ao vivo

---

## 📋 Checklist antes do deploy

- [ ] Portfólio: 6 casos certos?
- [ ] Fotografia: 20 fotos variadas (mix de categorias)?
- [ ] Drone: 9 imagens aéreas ok?
- [ ] Todos os CTAs WhatsApp funcionando?
- [ ] Mobile visto e aprovado?
- [ ] Copy traduzido/revisado?

---

## 🔗 URL ao vivo

Está disponível em:
- **Dev local**: http://localhost:3000/apresentacao
- **Produção** (após deploy): https://www.magonfotografia.com.br/apresentacao

