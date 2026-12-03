# JEF Finanças 💚

Controle financeiro pessoal **por voz**, feito para o iPhone. Fale e ele vai adicionando:

> “Gastei 50 reais no mercado” · “Recebi 3 mil de salário” · “Transferi 200 para a poupança”

## Instalar no iPhone
1. Abra **https://frjfelipe-droid.github.io/JEFFinancas/** no **Safari**
2. Toque em **Compartilhar** → **Adicionar à Tela de Início**
3. Pronto: abre em tela cheia, como um app, e funciona offline.

## O que ele entende
| Você fala | Vira |
|---|---|
| gastei 50,90 no mercado | Saída · Mercado · R$ 50,90 |
| recebi 5 mil de salário | Entrada · Salário · R$ 5.000 |
| transferi 1000 para a poupança | Transferência Banco → Poupança |
| fiz um pix de 80 para a Maria | Transferência para Maria (sai do saldo) |
| paguei 120 de luz ontem | Saída · Contas · data de ontem |
| paguei 1.500 de aluguel dia 5 | Saída · Moradia · dia 5 |
| gastei 30 no uber e 45 no ifood | **duas** saídas de uma vez |
| entrou 1500 no nubank | Entrada na conta “Nubank” (se existir) |

Valores por extenso também funcionam (“cinquenta reais e noventa centavos”, “dois mil e quinhentos”).
Se o microfone do app não funcionar, use o 🎤 do teclado do iPhone no campo de texto: o resultado é o mesmo.

## Recursos
- Saldo total e por conta, resumo do mês, gráfico de gastos por categoria
- Extrato com busca e filtros (entradas, saídas, transferências)
- Contas personalizáveis com saldo inicial
- Toque em qualquer transação para editar ou excluir; “Desfazer” logo após adicionar
- Ocultar valores (ícone do olho)
- Backup em JSON e exportação para planilha (CSV)

## Privacidade
Os dados ficam **só no seu iPhone** (armazenamento local do navegador). Nada é enviado para servidor.
Faça backup de vez em quando em **Ajustes → Exportar**.

## Arquivos
`index.html` (telas) · `styles.css` (visual) · `app.js` (lógica) · `parser.js` (entende as frases) · `sw.js` (offline) · `manifest.json` (instalação)
