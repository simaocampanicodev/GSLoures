# Ferramentas do site GS Loures

## Atualizar os dados desportivos (jogos, plantel, equipa técnica, classificação)
```
node tools/atualizar-dados.mjs          # lê as fontes e escreve assets/js/live.js
node tools/atualizar-dados.mjs --dry    # só mostra o que mudou, sem escrever
```
- Fontes: zerozero.pt (jogos e horários, plantel com números, equipa técnica, dirigentes) e ogol.com.br (classificação, presidente).
- O site lê `assets/js/live.js` por cima de `assets/js/data.js`. Se uma fonte falhar ou vier incompleta, o ficheiro não é alterado.
- Não precisa de instalar nada (Node 18 ou mais recente).
- Para correr sozinho todos os dias a PC ligado (Windows):
  `schtasks /Create /SC DAILY /ST 08:00 /TN "GSLoures atualizar dados" /TR "node C:\caminho\GSLoures\tools\atualizar-dados.mjs"`
- Se o site estiver alojado (Vercel, Netlify, GitHub Pages), é preciso correr o script no próprio alojamento (por exemplo, um GitHub Actions diário) e voltar a publicar o ficheiro `live.js`.
- O que NÃO se atualiza sozinho: camisolas, parceiros, fotografias, notícias do estádio (`STADIUM` em data.js) e palmarés. Vêm do Facebook do clube e da imprensa.

## Pedidos de sócio
Sem configuração, o formulário abre o email do visitante com o pedido pronto para a secretaria. Para o pedido chegar à secretaria sem passar pelo email do visitante, cria um formulário num serviço como o Formspree (associado a gslouresclube1913@sapo.pt) e cola o endereço em `CLUB.formEndpoint` no `assets/js/data.js`.

## Outras ferramentas
- `trace.js`: vetoriza o emblema por camadas (flood fill + potrace).
- `shot.js`: screenshots com puppeteer-core + Edge headless.
