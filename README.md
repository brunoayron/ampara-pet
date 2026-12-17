# AMPARA PET 🐾

**Tecnologia e inovação social na proteção animal em Teresina–PI**

O AMPARA PET é uma plataforma colaborativa que aproxima cidadãos, tutores, protetores independentes, ONGs e voluntários para facilitar a identificação e a assistência a cães e gatos em situação de abandono, vulnerabilidade ou desaparecimento.

## Problema social
A comunicação fragmentada e a falta de informações organizadas dificultam a localização de animais perdidos, a divulgação de animais para adoção e a mobilização de pessoas para ajudar em ocorrências.

## Objetivo
Desenvolver uma solução digital acessível para registrar animais e ocorrências, divulgar adoções responsáveis e conectar pessoas que possam oferecer apoio.

## Funcionalidades previstas
- [x] Página inicial e apresentação da proposta
- [x] Cadastro demonstrativo de animais/ocorrências
- [x] Listagem com filtros por situação
- [ ] Mapa geográfico com Leaflet e OpenStreetMap
- [ ] Autenticação e perfis de usuário
- [ ] Banco de dados PostgreSQL via Supabase
- [ ] Upload de fotografias
- [ ] Painel de moderação e administração

## Tecnologias
- React + TypeScript
- Vite
- CSS
- Planejado: Tailwind CSS, Leaflet, Supabase/PostgreSQL
- Git e GitHub

## Executar localmente
É necessário ter Node.js instalado.

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite no terminal.

## Estrutura
```text
ampara-pet/
├── docs/
│   ├── PROJETO.md
│   ├── RELATORIO.md
│   └── LINKEDIN.md
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
└── tsconfig.json
```

## Cuidados e responsabilidade
O projeto é um protótipo acadêmico. Não publique dados pessoais, endereços residenciais ou contatos sem consentimento. A localização de ocorrências deve ser aproximada quando houver risco à privacidade ou à segurança do animal. Cadastros devem ser moderados antes de serem tratados como confirmados.

## Autor
Bruno Ayron de Souza Aguiar  
Projeto acadêmico – Análise e Desenvolvimento de Sistemas, Faculdade GRAN.

## Licença
Este projeto está em desenvolvimento para fins educacionais. A licença poderá ser definida na primeira versão pública.
