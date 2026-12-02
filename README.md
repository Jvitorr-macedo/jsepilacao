# Jaqueline Sabino — Epilação e Estética (`@jsepilacao_estetica`)

Site institucional boutique desenvolvido em **Astro**, adaptado integralmente para o português (`pt-BR`) com a identidade visual e os protocolos clínicos da **Jaqueline Sabino Epilação e Estética** (Imaculada - PB).

## Estrutura do Projeto

- `src/data/clinica.ts`: Dados centralizados da clínica, WhatsApp `(83) 98897-5012`, Instagram `@jsepilacao_estetica`, protocolos, galeria e depoimentos.
- `src/styles/global.css`: Sistema de design (paleta Alabastro, Areia, Taupe e Dourado Champagne, tipografia editorial e responsividade).
- `src/layouts/Base.astro`: Layout principal com SEO, Open Graph e importação de fontes.
- `src/components/`: Componentes modulares (`Cabecalho.astro`, `Capa.astro`, `Sobre.astro`, `Servicos.astro`, `Galeria.astro`, `Depoimentos.astro`, `Agendamento.astro`, `Localizacao.astro`, `Rodape.astro`, `WhatsAppFlutuante.astro`).
- `src/pages/`: Página inicial (`index.astro`), `robots.txt.ts` e `sitemap.xml.ts`.

## Como executar

```bash
npm install
npm run dev
```
