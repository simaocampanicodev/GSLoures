# Ferramentas do site GS Loures

## Atualizar os dados desportivos (jogos, plantel, equipa técnica, classificação)
```
node tools/atualizar-dados.mjs          # lê as fontes e escreve assets/js/live.js
node tools/atualizar-dados.mjs --dry    # só mostra o que mudou, sem escrever
```
- Fontes: zerozero.pt (jogos e horários, plantel com números, equipa técnica) e ogol.com.br (classificação).
- O site lê `assets/js/live.js` por cima de `assets/js/data.js`. Se uma fonte falhar, vier incompleta ou trouxer o plantel de outra equipa, essa parte fica como estava e as outras atualizam-se na mesma.
- Não precisa de instalar nada (Node 18 ou mais recente).

## Atualizar e publicar
```
node tools/publicar-dados.mjs
```
Traz a última versão do repositório, atualiza os dados e envia só o `live.js`. A Vercel publica o site a seguir. A pasta tem de estar no ramo `main`.

- **Tem de correr num computador.** O zerozero e o ogol recusam servidores (GitHub Actions, Vercel) com o erro 403.
- Para correr sozinho todos os dias no Windows, cola isto uma vez na linha de comandos (muda a pasta). Se o PC estiver desligado às 09:00, corre quando voltar a ligar:
  ```
  powershell -NoProfile -Command "Register-ScheduledTask -TaskName 'GSLoures atualizar dados' -Trigger (New-ScheduledTaskTrigger -Daily -At 09:00) -Settings (New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries) -Action (New-ScheduledTaskAction -Execute (Get-Command node).Source -Argument 'tools\publicar-dados.mjs' -WorkingDirectory 'C:\caminho\GSLoures')"
  ```
- Para parar: `schtasks /Delete /TN "GSLoures atualizar dados"`
- O que NÃO se atualiza sozinho: presidente (só aparece um aviso se o ogol indicar outro), camisolas, parceiros, fotografias, notícias do estádio (`STADIUM` em data.js) e palmarés. Vêm do Facebook do clube e da imprensa.

## Pedidos de sócio
Sem configuração, o formulário abre o email do visitante com o pedido pronto para a secretaria. Para o pedido chegar à secretaria sem passar pelo email do visitante, cria um formulário num serviço como o Formspree (associado a gslouresclube1913@sapo.pt) e cola o endereço em `CLUB.formEndpoint` no `assets/js/data.js`.

## Outras ferramentas
- `trace.js`: vetoriza o emblema por camadas (flood fill + potrace).
- `shot.js`: screenshots com puppeteer-core + Edge headless.
