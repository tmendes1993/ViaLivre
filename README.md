# ViaLivre
Fase 9 · Protótipo navegável de transportes públicos em português e inglês.

Abrir dist/index.html diretamente num navegador. Não requer instalação. Para testar a lógica, executar node test.cjs com Node.js 20 ou superior.

## Demonstração
1. Pesquisar Campus, Castelo Branco → Fundão às 08:00. Comparar a viagem das 08:10 com o autocarro direto das 08:35.
2. Abrir o primeiro itinerário e consultar a ligação. Aos 12 minutos disponíveis descontam-se 4 a pé. A margem de 8 minutos supera o limiar experimental de 5.
3. Voltar e selecionar a viagem. O atraso simulado de 10 minutos desencadeia um alerta. Abrir o alerta e comparar as chegadas às 09:25 e às 09:45. Só a confirmação muda o percurso.
4. Nas definições, testar inglês, texto maior e falta de rede. Consultar a viagem guardada. Para repetir, desativar a simulação e concluir a viagem.

## Âmbito
Os nove ecrãs A01–A09 seguem os fluxos da fase 8. Quatro locais de demonstração e horários relativos ao pedido, sem ligação a operadores, pagamentos ou notificações externas. A simulação sem rede funciona na aplicação aberta. O armazenamento local depende do navegador. Os resultados dos testes com utilizadores continuam por recolher.
