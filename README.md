# Cidadania Digital

Guias simples e interativos para usar a tecnologia com mais segurança.

Site: https://rodrigofx3.github.io/cidadania-digital/

Site estático, sem build: HTML, CSS e JS puros.

| Página | Conteúdo |
|---|---|
| `index.html` | Escolha do tema |
| `ia.html` | IA sem mistério: o que é IA, riscos, deepfakes e regras de uso seguro |
| `seguranca.html` | Internet mais segura: golpes, senhas, privacidade |

## Rodar local
```
python -m http.server 8765 --bind 127.0.0.1
```
Abrir http://127.0.0.1:8765

## Formulários de avaliação
Os links ficam em `js/config.js`. Enquanto um link estiver vazio, a página mostra um aviso no lugar do botão.

## Quiz
As perguntas ficam no `<script>` com `window.QUIZ` no fim de cada página.
