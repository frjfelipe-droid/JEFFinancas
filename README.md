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

## Seus dados no iPhone (sem conta)
O JEF abre em tela cheia, como um app, e guarda tudo no próprio iPhone.
Em **Ajustes › Salvar extrato no iPhone** ele cria o arquivo **Extrato do JEF.xlsx**. Escolha **Salvar em Arquivos** (de preferência no **iCloud Drive**).
É uma planilha com todos os registros e, escondida dentro dela, uma cópia completa (lembretes, categorias…).
Apagou o app, reinstalou ou trocou de iPhone? Na primeira tela toque em **Já usei antes? Restaurar meu extrato** e escolha o arquivo.
O app avisa na tela inicial quando é hora de salvar uma cópia nova.

## Registro do banco com 1 toque (app Atalhos)
O iPhone não deixa nenhum app ler notificações de outro app. O Atalhos copia a mensagem do banco (SMS ou Apple Pay) e mostra um aviso. No JEF, toque em **Adicionar do banco** e pronto.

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

---

# Gestão de Equipe (pasta `gestao/`)

Sistema de gestão para **chefes e operadores**, no mesmo visual de painel (cartões brancos, destaque laranja).
Abra **https://frjfelipe-droid.github.io/JEFFinancas/gestao/**

- **Login por PIN**: cada pessoa toca no próprio nome e digita o PIN de 4 números (5 erros = espera 30s; a tela bloqueia sozinha quando ninguém mexe).
- **Primeiro acesso**: cria a conta do chefe. O chefe cadastra os operadores em **Equipe**, cada um com o próprio PIN, e pode trocar PIN, desativar ou promover a chefe.
- **Chefe**: painel com indicadores, produtividade de 7 dias e destaques; **Tarefas** (quadro/lista, prioridade, prazo, responsável, comentários); **Registros** (aprovar ou pedir ajuste); **Serviços**; **Relatórios** (horas por operador e por serviço, exportar CSV, imprimir); **Ajustes** (backup, meta diária, bloqueio).
- **Operador**: painel próprio, cronômetro de trabalho, minhas tarefas (iniciar/concluir), registrar o que fez, corrigir quando o chefe pede ajuste.
- **Banco online grátis (vários celulares)**: em **Ajustes › Banco online**, siga os 3 passos (conta no Supabase, rodar `gestao/supabase.sql`, colar URL e chave). Depois envie o **link de conexão** para a equipe: cada celular abre o link uma vez e tudo sincroniza sozinho (funciona sem internet e envia depois).
- Sem o banco online, os dados ficam só no navegador do aparelho. Em **Ajustes › Dados de exemplo** há uma equipe de teste (PINs 1111 a 4444).
