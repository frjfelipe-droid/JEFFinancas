# JEF Finanças 💚

Controle financeiro pessoal **por voz**, feito para o iPhone. Fale e ele vai adicionando:

> “Gastei 50 reais no mercado” · “Recebi 3 mil de salário” · “Transferi 200 para a poupança”

## Instalar no iPhone
1. Abra **https://frjfelipe-droid.github.io/JEFFinancas/** no **Safari**
2. Toque em **Compartilhar** → **Adicionar à Tela de Início**
3. Pronto: abre em tela cheia, como um app, e funciona offline.

## Como funciona
- Na primeira vez, o app pede **seu nome** e **quanto você ganha por mês**.
- **Total de entradas** = renda mensal + entradas extras do mês.
- **Resumo do mês**: saídas, sobra e quanto da renda já foi gasto.
- Tudo é calculado **por mês**: virou o mês, começa do zero (o histórico continua no extrato).

## Falando
| Você fala | Vira |
|---|---|
| entrou 300 de freela | Entrada (+) · Freelance |
| saiu 50 no mercado | Saída (−) · Mercado |
| saiu 120 de luz ontem | Saída · Contas · data de ontem |
| paguei 1.500 de aluguel dia 5 | Saída · Moradia · dia 5 |
| saiu 30 no uber e 45 no ifood | **duas** saídas de uma vez |

A renda mensal já conta automaticamente, então fale só as entradas extras.
Se o microfone do app não funcionar, use o 🎤 do teclado do iPhone no campo de texto.

## Extrato
Busca, filtros e botão **Baixar**: gera o extrato do mês (ou completo) em **PDF** ou **Excel (.xlsx)**.

## Privacidade
Os dados ficam **só no seu iPhone** (armazenamento local do navegador). Nada é enviado para servidor.
Faça backup de vez em quando em **Ajustes → Exportar**.

## Arquivos
`index.html` (telas) · `styles.css` (visual) · `app.js` (lógica) · `parser.js` (entende as frases) · `sw.js` (offline) · `vendor/` (geradores de PDF e Excel) · `manifest.json` (instalação)
