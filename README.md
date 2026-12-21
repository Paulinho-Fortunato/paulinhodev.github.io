# Paulinho Dev — Portfólio

Portfólio pessoal de **Paulinho Fortunato** (`Paulinho Dev`), desenvolvedor front-end baseado em Luanda, Angola. Site estático leve, responsivo e sem passo de build — pronto para GitHub Pages.

## Melhorias incluídas

- **Identidade visual moderna**: tema escuro em obsidian e verde esmeralda (com **modo claro** persistido em `localStorage`).
- **Secção de projetos reais**: 9 projetos públicos do GitHub com filtro por categoria, pesquisa instantânea e modal de detalhes acessível.
- **Painel interativo**: alternância entre visualização de código (`perfil.ts`) e um mini **terminal interativo** (`help`, `sobre`, `stack`, `projetos`, `rain`, `tema`, `clear`).
- **Efeito ambiente otimizado**: substituiu centenas de nós DOM por um único `<canvas>` leve com suporte a `prefers-reduced-motion` e modo Matrix opcional.
- **Formulário funcional e seguro**: removeu o script quebrado do Firebase e adicionou validação inline acessível + configuração pronta para email ou endpoint API.
- **SEO & Acessibilidade**: meta tags Open Graph, favicon SVG, navegação por teclado, estados `:focus-visible` e contraste reforçado.
- **Limpeza do repositório**: removidos `bootstrap.css` e `responsive.css` (não utilizados).

## Estrutura

```text
.
├── index.html   # Marcação semântica e metadados
├── style.css    # Design system, temas claro/escuro e responsividade
├── script.js    # Projetos, filtros, terminal, canvas, modal e formulário
├── LICENSE
└── README.md
```

## Configurar o contacto direto

Abra `script.js` e edite o objeto `CONTACT_CONFIG`:

```js
const CONTACT_CONFIG = {
  email: 'teu-email@exemplo.com', // Ativa o cartão de email e link mailto
  formEndpoint: 'https://...',    // Opcional: endpoint POST (Formspree, Supabase Edge Function, etc.)
  githubUrl: 'https://github.com/Paulinho-Fortunato',
};
```

## Executar localmente

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.
