# Corrigir sitemap para o Google

## Causa
O endereço /sitemap.xml não existe no site hoje — ele responde "página não encontrada" (404). Por isso o Google mostra "Erro de HTTP geral".

## O que será feito
1. Criar o sitemap com as páginas públicas: início, transfers, transfer regular, transfer privativo, lanchas, orçamento e contato. A antiga "outros serviços" fica de fora (ela só redireciona para o início).
2. O sitemap usará o endereço oficial https://k-beca-coastal-journeys.lovable.app, aberto a todos, sem login.
3. Acrescentar ao robots.txt a linha `Sitemap: https://k-beca-coastal-journeys.lovable.app/sitemap.xml`, mantendo o resto igual.
4. Nada de design, textos ou funções do site será alterado.
5. Publicar e conferir que o endereço responde corretamente com XML.

## Detalhes técnicos
- Seguir a receita oficial de sitemap do projeto (gerado a partir das rotas, com `staticData.sitemap` em cada rota; `false` em outros-servicos), servido em `/sitemap.xml` com `Content-Type: application/xml`.
- Sem `<lastmod>` (não há datas reais por página).
- Após publicar: checar status 200 e content-type via curl.
