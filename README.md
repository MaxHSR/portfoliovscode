# Portfólio — Maximilian Sabrit

Portfólio web minimalista e responsivo desenvolvido em HTML5, CSS3 e JavaScript puro, inspirado no design system da Apple (*Apple Aesthetic*).

## Estrutura do Projeto

```text
.
├── index.html      # Estrutura semântica e seções do portfólio
├── style.css       # Identidade visual, Bento Grid, responsividade e animações
├── script.js       # Fallbacks de mídia, IntersectionObserver, Lightbox e cópia de e-mail
├── README.md       # Documentação do projeto
└── assets/         # Pasta destinada às mídias locais
```

## Mídias esperadas em `assets/`

Coloque os seguintes arquivos dentro da pasta `assets/` para substituir automaticamente os placeholders minimalistas (`#E5E5EA`):

| Arquivo | Seção | Tipo |
| --- | --- | --- |
| `./assets/EU.jpg` | Sobre Mim (`#sobre`) | Imagem |
| `./assets/VidA.mp4` | Trabalhos Autorais (`#autorais`) | Vídeo MP4 |
| `./assets/Foto1.jpg` | Trabalhos Autorais (`#autorais`) | Imagem |
| `./assets/Foto2.jpg` | Trabalhos Autorais (`#autorais`) | Imagem |
| `./assets/Curso1.jpg` | Trabalhos do Semestre (`#semestre`) | Imagem |
| `./assets/Trab1.jpg` | Trabalhos da Matéria (`#materia`) | Imagem |
| `./assets/Trab2.jpg` | Trabalhos da Matéria (`#materia`) | Imagem |

## Recursos Implementados

- **Identidade Visual Apple Aesthetic:** Paleta com `#FFFFFF`, `#F5F5F7`, `#1D1D1F`, `#86868B` e `#0066CC`, tipografia nativa Apple (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`) e bastante espaço em branco.
- **Navbar Glassmorphism:** Barra fixa no topo com `backdrop-filter: blur(20px)`, scroll suave, destaque de seção ativa e menu mobile acessível.
- **Placeholders Elegantes (`#E5E5EA`):** Tratamento `onerror` em todas as imagens e fallback/poster no vídeo `VidA.mp4` para exibir placeholders limpos enquanto os arquivos não estiverem em `assets/`.
- **Animações ao Rolar:** Revelação suave via `IntersectionObserver` com suporte a `prefers-reduced-motion`.
- **Lightbox Modal:** Visualização ampliada ao clicar nas fotografias carregadas, com navegação por teclado (`Esc`, `←`, `→`).
- **Contato:** Link `mailto:` com botão discreto para copiar o e-mail `maximilian.sabrit@acad.espm.br` e link para o GitHub.

## Como Visualizar

Abra o arquivo `index.html` diretamente no navegador ou utilize uma extensão como **Live Server** no VS Code para visualizar com recarregamento automático.
