# JEF Finanças 💚

Controle financeiro pessoal **por voz**, feito para o iPhone. Fale e ele vai adicionando:

> “Gastei 50 reais no mercado” · “Recebi 3 mil de salário” · “Transferi 200 para a poupança”

## Instalar no iPhone (faça isso ANTES de usar)
1. Abra **https://frjfelipe-droid.github.io/JEFFinancas/** no **Safari**
2. Toque em **Compartilhar** → **Adicionar à Tela de Início**
3. Abra pelo **ícone novo** e use sempre por ele

> No iPhone, o que é salvo no Safari **não passa** para o app da Tela de Início (são espaços separados).
> Se já usou no Safari: lá vá em Ajustes → **Copiar dados**; no app, Ajustes → **Colar dados**.

## Como falar
| Padrão | Exemplo | Vira |
|---|---|---|
| **Entrou** [valor] **de** [o quê] **no** [onde] | entrou 3 mil de salário no banco | Entrada · Salário · Banco |
| **Saiu** [valor] **no / de** [o quê] | saiu 50 no mercado | Saída · Mercado |
| | saiu 120 de luz no cartão ontem | Saída · Contas · Cartão · ontem |
| **Emprestei** [valor] **para** [pessoa] | emprestei 200 para o João | Saída · Empréstimos |
| [pessoa] **me devolveu** [valor] | o João me devolveu 200 | Entrada · Empréstimos |
| [pessoa] **me emprestou** [valor] | o Pedro me emprestou 500 | Entrada · Empréstimos |
| **categoria** [nome] | saiu 80 categoria lazer | Saída · Lazer |

Várias de uma vez: “saiu 30 no Uber e 45 no iFood”. Datas: “ontem”, “anteontem”, “dia 5”.
Corrigiu a categoria de um registro? O app **aprende** e usa a mesma categoria da próxima vez.

## Lembretes
Fale: **“dia 7 tenho que pagar o João, me avisa dia 5”** · “me lembra dia 10 de pagar o aluguel 1.500 todo mês” · “dia 20 tenho que receber 300 do Pedro”.
- Aparece em **Lembretes** na tela inicial, destacado quando chega o dia do aviso (vermelho se atrasar).
- Botão ✓ **Paguei/Recebi**: registra a saída/entrada e, se for mensal, já passa para o próximo mês.
- **Colocar no Calendário do iPhone**: cria o evento com alerta no dia do aviso (9h) e no vencimento, e chega **mesmo com o app fechado**.
- Com o app aberto, também avisa por notificação.

## Microfone (iPhone)
Na primeira vez, toque em **Permitir microfone**. O iPhone mostra “Permitir”, e a voz passa a funcionar, com o microfone do iPhone, AirPods ou fone.
Se aparecer erro: **Safari › aA › Ajustes do Site › Microfone › Permitir**. E o **Ditado** precisa estar ativo: **Ajustes › Geral › Teclado › Ativar Ditado**.

## Registro automático (app Atalhos)
O iPhone não deixa nenhum app ler notificações de outro app. O Atalhos manda os dados para o JEF sozinho:
- **SMS do banco:** Automação › Mensagem contém “R$” › Executar Imediatamente › *Codificar URL* (Mensagem) › *Abrir URLs*:
  `https://frjfelipe-droid.github.io/JEFFinancas/?add=` + Texto codificado
- **E-mail do banco:** Automação › E-mail (remetente do banco) › mesmo esquema com o Assunto
- **Apple Pay:** Automação › Transação › *Codificar URL* (Comerciante) › *Abrir URLs*:
  `https://frjfelipe-droid.github.io/JEFFinancas/?valor=` Quantia `&loja=` Texto codificado

O JEF abre por um instante, registra, mostra “Registrado ✓” e ignora repetições.
O ícone da Tela de Início abre pelo **Safari** (é o mesmo armazenamento que o Atalhos usa). Abra o app pelo menos uma vez por semana e faça backup de vez em quando.

## Recursos
- Tudo começa em R$ 0,00 e é calculado **por mês**
- Pede a permissão de **microfone** e **notificações** logo no início
- Tutorial na primeira vez (e no botão **?** do topo)
- **Gráficos**: gastos e entradas por categoria, últimos 6 meses, toque para ver e editar cada registro
- Categorias próprias (ex.: Igreja, Academia), reconhecidas pela voz
- Extrato com busca e download em **PDF** ou **Excel**
- Dados salvos no aparelho, sem conta (com cópia de segurança interna)

## Privacidade
Os dados ficam **só no seu iPhone** (armazenamento local do navegador). Nada é enviado para servidor.
Faça backup de vez em quando em **Ajustes → Exportar**.

## Arquivos
`index.html` (telas) · `styles.css` (visual) · `app.js` (lógica) · `parser.js` (entende as frases) · `sw.js` (offline) · `vendor/` (geradores de PDF e Excel) · `manifest.json` (instalação)
