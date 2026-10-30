# Corrigir o nome "Lovable" nos resultados do Google

## O que já está certo no site publicado (conferido agora)
- Título da página inicial: "K-BEÇA Turismo — Sua aventura pelos Lençóis começa aqui"
- og:site_name = "K-BEÇA Turismo" e application-name = "K-BEÇA Turismo"
- Schema.org WebSite com name "K-BEÇA Turismo" e alternateName "K-BEÇA"
- Schema.org TravelAgency com name "K-BEÇA Turismo"
- Nenhuma tag, título ou descrição com o nome Lovable. A única menção é o próprio endereço (lovable.app), que não será alterado.

## Por que o Google ainda mostra "Lovable"
O Google guarda a versão antiga do site e só atualiza o nome depois de rastrear de novo a página inicial, o que pode levar dias ou semanas. Também falta um sinal que ajuda o Google a confirmar qual é a página principal.

## Correções (gratuitas, sem mudar visual nem endereço)
1. Página inicial: adicionar o endereço oficial da página (canonical) e og:url apontando para https://k-beca-coastal-journeys.lovable.app/.
2. Página inicial: adicionar twitter:title/description iguais ao título da home, para tudo ficar consistente.
3. Conferir que o WebSite do Schema.org aparece só uma vez e com o mesmo endereço da canonical.
4. Publicar o site e conferir o site publicado.

## Depois de publicar (você faz no Search Console)
- Inspecionar o endereço da página inicial e clicar em "Solicitar indexação".
- O nome muda quando o Google atualizar. Não há como forçar mais rápido.

## Detalhes técnicos
- Editar só o head() de src/routes/index.tsx (links canonical + meta og:url, twitter:*).
- Sem mudanças em layout, textos visíveis ou funcionalidades.
