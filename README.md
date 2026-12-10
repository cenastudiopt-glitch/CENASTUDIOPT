# Cena Studio · site público

Site da Cena Studio (fotografia, vídeo e conteúdo em Braga). HTML, CSS e JavaScript simples, sem passo de build.

- `index.html` página única
- `assets/site.css` estilos
- `assets/site.js` vídeos, formulário e animações
- `assets/` vídeos (mp4), capas (jpg), fotos e logos
- `vercel.json` configuração da Vercel

## Formulário

O formulário "Pede a tua proposta" grava cada pedido na tabela `candidaturas` do Supabase da Cena. A chave que está no `site.js` é pública e só permite inserir.

## Publicar

Cada alteração enviada para o ramo `main` é publicada pela Vercel no projeto `cenastudio`.
