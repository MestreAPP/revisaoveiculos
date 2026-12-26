# Revisão automotiva

App de revisão de motores Otto (gasolina, etanol e flex), injeção, ignição, direção e suspensão. Funciona sem internet depois de instalado e sincroniza as revisões pelo Firebase.

## Publicar no GitHub Pages

Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.

## Arquivos

- `index.html`: o app inteiro
- `manifest.webmanifest`, `sw.js`, `icone-*.png`: instalação e uso sem internet
- `firestore.rules`: regras que devem estar publicadas no Firestore

Ao alterar o `index.html`, mude também o nome do cache (`C`) no início do `sw.js`.

A `apiKey` no `index.html` só identifica o projeto Firebase e não é secreta. Os dados são protegidos pelo login e pelas regras do Firestore. Não coloque senhas nem a chave de assinatura do APK neste repositório.
