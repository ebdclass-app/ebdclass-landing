# ebdclass-landing

Site de `ebdclass.com.br` (GitHub Pages, domínio em `CNAME`). HTML e CSS estáticos, sem build.

| Arquivo | O que é |
|---|---|
| `index.html` | A landing page. Textos, seções e dados estruturados (JSON-LD) ficam aqui |
| `landing.css` | Estilos da landing e a base das páginas internas (barra, botões, títulos, dúvidas, rodapé) |
| `landing.js` | Menu mobile, alternância mensal/semestral/anual, a capa (vídeo da chamada e total da secretaria), seletor de preço, barra fixa do celular, aviso de cookies e rastreamento de cliques |
| `sobre.html` | Quem criou o EBD Class: a foto e a história do fundador. Só se chega a ela pelo link "Quem criou" do rodapé; a página principal não fala dela, por decisão do dono |
| `ajuda.html`, `primeiro-acesso.html`, `termos.html`, `privacidade.html`, `exclusao-conta.html` | Páginas internas, no mesmo visual da principal |
| `paginas.css`, `paginas.js` | Só o que as páginas internas têm a mais: a capa curta, o cartão do documento com o índice ao lado e o menu do celular. Carregue `paginas.css` depois de `landing.css` |
| `img/` | Telas reais do app (WebP), o símbolo branco e a imagem de compartilhamento `og-ebdclass.jpg` |
| `video/chamada.mp4` | Gravação real da chamada (15 s, sem som), com a bolinha que mostra onde tocar e a "Igreja Exemplo" |
| `robots.txt`, `sitemap.xml` | SEO. Atualize o `lastmod` do `sitemap.xml` quando mudar uma página |
| `llms.txt` | Resumo do produto para buscadores de IA (ChatGPT, Claude, Gemini, Perplexity). Confira preços e recursos quando mudar o plano |

## Como a página funciona (22/12/2026)

A página foi refeita para explicar o sistema depressa: seis seções e cerca de 320 palavras à vista no celular (eram dez e cerca de 1.400). Regra para mudar qualquer coisa: a imagem explica, o texto só dá o nome. Se um bloco precisa de parágrafo, ele vai para as Dúvidas ou para a Ajuda.

1. **Capa:** "Você marca no celular. O relatório sai pronto." O título fala com quem lê, que é quase sempre o secretário: é ele quem escolhe o sistema e, em muitas igrejas, quem faz a chamada. O celular sai da lombada do livro do símbolo e mostra a gravação real da chamada. O cartão "Na secretaria" acompanha, **sem nunca cobrir a tela do celular**: embaixo dele no telefone (só com a turma que muda) e ao lado nas telas largas: a turma Adolescentes sai de "Pendente" e o total sobe de 16 para 21 no segundo em que o professor salva (`SALVOU` em `landing.js`). Toca duas vezes e para; o botão ao lado pausa e repete. Só começa com o celular quase inteiro à vista.
2. **Como funciona:** três passos, do P na sala ao relatório do pastor.
3. **Recursos:** cinco cartões, cada um com o recorte de uma tela: faltas seguidas, computador, sem sinal, revistas, congregações. No celular, os dois últimos ficam sem tela, para encurtar a página.
4. **Preços:** um preço por vez. A tabela completa e as condições (garantia, aniversariantes, pagamento) ficam em "Ver todos os planos"; ali o número grande é o que se paga de uma vez (o ano ou o semestre) e o valor por mês vem embaixo.
5. **Dúvidas:** nove, só o que os cartões não respondem. O JSON-LD acompanha as perguntas visíveis: mudar uma, mudar a outra.
6. **Convite final.**

Visual: fundo claro, títulos em dois pesos (`.t`: a primeira frase em 400, a segunda em 800 no Azul EBD), cartões brancos sem borda e telas recortadas que somem na borda de baixo. O livro só aparece grande na capa e no convite final. O único movimento automático é o da capa.

Os números das telas combinam: os 21 presentes da capa são os mesmos da tela Geral e do relatório em PDF. Ao trocar uma tela, troque as outras. O link da Google Play fica só no rodapé: a página convida a abrir no navegador, sem instalar.

Ao comparar `saida` e `section_view` com antes de 22/12/2026, lembre que as seções `perguntas`, `demonstracao`, `oferta`, `confianca` e `perfis` não existem mais. As âncoras antigas (`#demonstracao`, `#teste-gratis`, `#seguranca`) continuam levando ao lugar certo.

### Páginas internas

Usam a barra, o rodapé, os títulos em dois pesos e os cartões da principal, com uma capa Céu mais baixa e sem o livro (ele é só da capa principal e do convite final). A barra e o rodapé são repetidos em cada arquivo: mudou um link em `index.html`, mude em todas.

- **Termos, Privacidade e Exclusão de conta:** cada item é uma `<section id="...">` e tem um link no índice "Neste documento". Item novo entra nos dois lugares. O `id="cookies"` da Privacidade é usado pelo aviso de cookies e pelo app: não mude.
- **Mudou o texto dos Termos ou da Privacidade?** Atualize a data na capa e no fim do documento e `TERMOS_VERSAO` no app. Mudança só de visual não mexe na data.
- **Sem medição:** estas páginas não carregam `landing.js`, então não têm Umami, Pixel nem aviso de cookies. O link "Cookies" do rodapé leva a `index.html#cookies`, que abre o aviso.

### Preço sem assustar quem ainda vai testar

O preço continua à vista (é um valor da marca, e o anúncio já diz "a partir de R$ 34,90"), mas a decisão de testar fica separada da decisão de comprar:

- A seção se chama "Teste quatro domingos. Escolha o plano só depois." e pergunta **"Quantos alunos tem a sua EBD?"**: aparece um preço por vez, não 15 números. Os valores vêm dos `data-*` da tabela completa, que fica recolhida em "Ver todos os planos".
- O texto diz que a escolha é no fim do teste, que nada é cobrado de quem não assina e que não há cartão.
- O secretário quase nunca é quem paga. O convite final e a pergunta das dúvidas dizem: teste antes de pedir e leve o relatório da sua própria EBD para a conversa.
- Para conferir: `preco_faixa` (faixa escolhida) e `planos_detalhes` (abriu a tabela completa), junto com `section_view` de `planos` e os `cta_click` com `section = planos`.

### Textos

A voz é a das legendas do Instagram (`marketing/artes/legendas.txt` no app): cenas do domingo, perguntas que a secretaria ouve, números concretos. Evite as frases que qualquer pessoa reconhece como texto genérico de site: "num só lugar", "num só painel", "tudo o que você precisa", "muito mais que", "sob controle", "em poucos cliques/toques", "simples e completo", "transforme", "descomplique", "pode confiar", "feito para você". Prefira dizer o que acontece: "Salvou, a secretaria já vê", "A soma fica pronta antes de você sair da igreja".

Regras que valem para a página inteira: um botão verde por tela (Brand Book); a **barra fixa** do celular só aparece depois da capa inteira (o cartão "Na secretaria" já fora da tela), para não cobrir a gravação, e some quando outro botão verde, o cartão de preço, o menu ou o rodapé estão à vista (com o aviso de cookies na tela, ele fica logo acima da barra); o **vídeo** só baixa quando aparece na tela e não toca sozinho para quem pediu menos movimento ou economia de dados; o **aviso de cookies** só aparece quando a capa sai da tela, para não cobrir a chamada chegando à secretaria (nada da Meta carrega antes da escolha).

O texto não promete nada que o app não faz. Antes de mudar uma frase sobre recurso, confira no app.

## Antes de mudar preço, plano ou condição

A fonte dos preços é `lib/faixas.ts` no repositório `ebdclass-app`. Se mudar lá, mude também a tabela de planos em `index.html` (`data-m` e `data-a` de cada `.tier`, o texto visível o `AggregateOffer` no JSON-LD e a lista de preços do `llms.txt`). O que cada plano libera está em `lib/plano.ts` do app.

## Telas do app em `img/`

São capturas do app com a "Igreja Exemplo" e alunos fictícios, geradas pelo `docs/videos/gravar/telas-da-lp.sh` do `ebdclass-app` (veja o `LEIAME.md` de lá). O mesmo script refaz `video/chamada.mp4` e `img/og-ebdclass.jpg` (imagem de compartilhamento). Quando o visual do app mudar, rode-o de novo e troque os arquivos mantendo os nomes e as proporções.

## Medição

**Onde as pessoas param.** Os eventos `rolagem` e `saida` respondem isso sem gravar a sessão de ninguém: quantos passam de cada quarto da página, em que seção saem e quanto tempo ficam. As gravações de sessão e os mapas de calor do Umami fazem o mesmo, mas só existem no plano **Business, a US$ 200 por mês** (o Hobby e o Pro não têm) — por isso não são usados aqui.

A análise é o **Umami Cloud** (cloud.umami.is): gratuito para este volume, sem cookies (o aviso de cookies do site é só por causa do Pixel da Meta, veja a seção abaixo). O script só é carregado quando `UMAMI_WEBSITE_ID` (no topo de `landing.js`) está preenchido; vazio, a página não envia nada a ninguém.

Para ativar: crie a conta no Umami Cloud, adicione o site `ebdclass.com.br`, copie o *Website ID* e cole em `UMAMI_WEBSITE_ID`. O script ignora acessos de outros domínios (localhost, prévias) e respeita o "Não rastrear" do navegador.

Eventos disparados antes de o script do Umami carregar ficam numa fila e são enviados quando ele chega (antes, a vista da capa se perdia). Nos cliques que saem do site na mesma aba (cadastro e login), a saída espera até 300 ms o envio do evento, para o clique não se perder.

Os eventos também vão para `window.dataLayer` e, se existirem, para `gtag()` ou `plausible()`:

| Evento | Quando |
|---|---|
| `cta_click` | Clique em qualquer botão com `data-cta` (`cta_id`, `cta_text`, `destination` = `signup` ou `anchor`, `section`) |
| `login_click`, `whatsapp_click`, `play_store_click` | Cliques nesses links (`where` diz o lugar) |
| `plan_cycle_toggle` | Troca entre mensal, semestral e anual na tabela completa (`cycle`) |
| `preco_faixa` | Escolheu uma faixa em "Quantos alunos tem a sua EBD?" (`faixa`) |
| `planos_detalhes` | Abriu "Ver todos os planos" |
| `faq_open` | Abertura de uma pergunta |
| `section_view` | Primeira vez que cada seção passa pelo meio da tela |
| `rolagem` | Marcas de 25%, 50%, 75% e 100% da página (`marco`), no máximo uma vez cada |
| `saida` | Ao sair ou trocar de aba: a seção mais distante (`ate`), quanto rolou (`rolou`, de 10 em 10%) e a faixa de tempo (`tempo`) |
| `demo_video` | O vídeo da chamada começou a tocar (`modo`: `auto` ou `toque`) |

Os links para `app.ebdclass.com.br/cadastro` saem com `utm_source=site`, `utm_medium=landing`, `utm_campaign=cadastro` e `utm_content=<id do botão>`. Se o visitante chegar com UTMs próprias (anúncio, WhatsApp), elas são repassadas no lugar dessas. O `fbclid` do anúncio também segue para o cadastro.

Os botões (`data-cta`): `nav`, `hero_primary`, `planos`, `final` e `sticky` (barra fixa do celular).

### Funil completo

O Umami do site e o da **tela de cadastro do app** usam o mesmo site (mesmo ID), então o funil fica num painel só. No Umami, em Relatórios > Funil, monte:

1. Visita de `/` (site)
2. Evento `cta_click` (clique em "Testar 4 domingos grátis")
3. Visita de `/cadastro` (app)
4. Evento `cadastro_inicio` (pediu o código por e-mail)
5. Evento `cadastro_codigo_ok` (confirmou o código)
6. Evento `cadastro_conta_criada` (usuário e senha)
7. Evento `cadastro_igreja_criada` (cadastro concluído)

No app também saem `cadastro_retomado` (voltou à etapa em que parou, depois de o navegador recarregar) e `cadastro_erro` (`etapa` e, às vezes, `motivo`). Nenhum evento leva e-mail, nome, telefone ou usuário (`lib/funil.ts` no app).

O que vem depois do cadastro (primeira turma, alunos, professor, aula e **primeira chamada**) não é rastreado no navegador: depois do login o app não usa ferramenta de rastreamento (Política, item 2). Esses números vêm do banco, na aba **Funil** do painel do super-admin (`supabase/parte45` no app).

Para ver os eventos sem painel, abra a página com `?ebd_debug=1` e o console do navegador.

### Pixel da Meta (anúncios) e aviso de cookies

O Pixel é o conjunto de dados **"EBD Class"** (ID `1123546126807480`, no portfólio e na conta de anúncios "EBD Class" da Meta). O ID já está em `META_PIXEL_ID` no topo de `landing.js`; o site passa a mostrar o aviso e a carregar o Pixel (depois do "OK, aceito") assim que esta versão for para o `main`. Sem ID (vazio) não haveria Pixel, aviso nem cookie. Com o ID preenchido:

- O aviso de cookies aparece (criado por `landing.js`, estilo `.cookie` em `landing.css`) com **Prefiro não** e **OK, aceito**, os dois iguais e bem visíveis, sem verde (o verde da tela é o da barra fixa). O texto é curto e sem jargão, mas diz a finalidade (medir de onde vêm as visitas dos anúncios) e leva à Política. Não tire a finalidade nem esconda o "Prefiro não": o consentimento precisa ser informado e a recusa tão fácil quanto a aceitação (guia de cookies da ANPD). O Pixel só carrega depois do "OK, aceito".
- A escolha fica no cookie `ebd_cookies` (`sim` ou `nao`, 180 dias) do domínio `.ebdclass.com.br`. O app lê o mesmo cookie (`lib/consentimento-cookies.ts` no `ebdclass-app`), então a pessoa escolhe uma vez só.
- O link **Cookies** do rodapé (`#cookie-prefs`, escondido enquanto o Pixel está desligado) reabre o aviso. Quem aceitou e depois recusa tem os cookies `_fbp` e `_fbc` apagados e a página recarregada sem o Pixel.
- À Meta vão a visita (`PageView`), o clique no WhatsApp (`Contact`) e o clique em "teste grátis" (`CtaSignupClick`, para remarketing). O cadastro concluído é registrado no app (`CompleteRegistration`).
- A `privacidade.html` (itens 2, 3, 5, 6, 7 e 10) já descreve isso. Se mudar o que é enviado à Meta, mude o texto junto e troque `TERMOS_VERSAO` no app.

**Para ligar:**

1. Crie o Pixel no Gerenciador de Eventos da Meta e **desligue a "Correspondência avançada automática"** (e os "eventos automáticos") nas configurações dele. Com ela ligada, a Meta lê campos de formulário (e-mail, nome, telefone) e a Política deixaria de ser verdadeira.
2. Cole o ID (só números) em `META_PIXEL_ID` e o mesmo ID em `NEXT_PUBLIC_META_PIXEL_ID` na Vercel (app), com novo deploy.
3. Verifique o domínio `ebdclass.com.br` em Segurança da marca > Domínios.
4. Aceite o aviso e confira `PageView`, `Contact` e `CtaSignupClick` em "Testar eventos".

## Testar no computador

```bash
python3 -m http.server 8099   # http://localhost:8099
```
