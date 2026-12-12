# Playwright | Wizard Bank — Test Automation Project

Projeto de automação de testes E2E desenvolvido com Playwright, JavaScript e Page Object Model (POM), com foco na validação dos fluxos bancários das áreas Customer e Manager.

O trabalho envolveu análise das funcionalidades, definição de cenários, implementação de testes automatizados, investigação de falhas na execução e validação dos resultados obtidos.

> Projeto prático do curso de QA Engineer da Mate academy, a partir de um repositório base com os testes da área Customer. Implementei os testes da área Manager e ajustei os de Customer. As instruções originais da tarefa estão em [TaskDescription.md](TaskDescription.md).

> **Resumo:** automação E2E com Playwright, JavaScript e Page Object Model para o Wizard Bank. 13 testes (8 implementados na área Manager e 5 de referência da área Customer, ajustados), com 100% de aprovação em 43,7 s no Chromium.

---

## 1. Contexto do produto

O [Wizard Bank](https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login) é uma aplicação web de simulação bancária que permite interações entre dois perfis: clientes e gerentes bancários.

A plataforma disponibiliza funcionalidades relacionadas à administração de clientes, abertura de contas e operações bancárias.

A partir da exploração da aplicação, identifiquei dois contextos principais:

- **Customer:** acesso à conta, consulta de informações bancárias, depósitos, saques e histórico de transações.
- **Manager:** gerenciamento de clientes, abertura de contas, seleção de moedas e pesquisa de clientes.

Esses fluxos foram utilizados como base para identificar comportamentos que precisavam ser validados, considerando a integridade das operações e a consistência das informações apresentadas ao usuário.

---

## 2. Análise e definição da estratégia

Antes da implementação, explorei os fluxos disponíveis na aplicação para compreender como as funcionalidades se relacionavam e quais resultados deveriam ser apresentados em cada operação.

### Critérios considerados na seleção dos cenários

- **Acesso:** verificar se cada perfil consegue acessar corretamente suas funcionalidades.
- **Integridade dos dados:** verificar se as informações de clientes e contas são apresentadas corretamente.
- **Regras das operações:** validar condições de depósitos e saques, incluindo saldo insuficiente.
- **Gerenciamento:** verificar se clientes podem ser cadastrados, pesquisados e excluídos.
- **Consistência das informações:** verificar se a abertura de contas e a seleção de moedas apresentam os resultados esperados.
- **Histórico:** verificar se as transações são apresentadas corretamente e se a tabela mantém sua estrutura mesmo sem registros.

### Estratégia de cobertura

**Customer — 5 cenários de referência**

1. Validação dos dados bancários da conta.
2. Realização de depósito e validação da transação.
3. Validação da mensagem de erro ao tentar sacar com saldo zero.
4. Logout do cliente.
5. Validação dos elementos da lista de transações vazia.

**Manager — 8 cenários implementados**

1. Login do gerente.
2. Cadastro de novo cliente.
3. Exclusão de cliente.
4. Abertura de conta.
5. Seleção de moedas.
6. Pesquisa de cliente pelo primeiro nome.
7. Pesquisa de cliente pelo sobrenome.
8. Pesquisa de cliente pelo código postal.

Os cenários da área Manager foram implementados a partir da análise dos fluxos da aplicação. Na área Customer, utilizei os testes de referência existentes no projeto, realizando os ajustes necessários para garantir sua execução e validação.

---

## 3. Execução e validação

A automação foi desenvolvida com Playwright e JavaScript, utilizando o padrão Page Object Model (POM) para separar elementos e interações das páginas da lógica dos testes.

### Organização da automação

- `src/pages/`: classes responsáveis pelos elementos e pelas interações com as páginas.
- `tests/customer/`: testes das funcionalidades do cliente.
- `tests/manager/`: testes das funcionalidades do gerente.
- `playwright.config.js`: configuração da execução dos testes.

Essa organização centraliza seletores e interações, reduz duplicações e facilita a manutenção.

### Estratégias de localização dos elementos

Foram utilizadas estratégias de localização como:

- `getByRole()`: localizar elementos por sua função semântica, como botões e linhas de tabelas.
- `locator()`: acessar elementos por seletores CSS quando necessário, como campos identificados por atributos específicos.

Após localizar o campo, utilizei `selectOption()` para selecionar opções em campos HTML do tipo select.

### Sincronização

No login do Customer, identifiquei que o campo `#userSelect` estava disponível antes de suas opções serem carregadas. Para evitar uma seleção prematura, incluí uma espera explícita pela primeira opção de cliente e realizei a seleção pelo valor interno da opção. Essa decisão tornou a interação compatível com o carregamento assíncrono da aplicação.

Outro caso de sincronização ocorreu no histórico de transações. Em vez de uma espera fixa, utilizei `expect(...).toPass()`, que reabre a tela de transações e repete a verificação até o registro do depósito aparecer.

### Assertions e validação dos resultados

Utilizei as assertions do Playwright para comparar o comportamento obtido com o esperado. Entre as validações realizadas:

- Visibilidade de elementos e mensagens.
- Conteúdo apresentado nos dados bancários.
- Valor e tipo das transações.
- Estrutura e conteúdo dos cabeçalhos de tabelas.
- Resultados das operações de gerenciamento de clientes.
- Comportamento apresentado após o logout.

A validação não se limitou a verificar se uma ação foi executada: o objetivo foi verificar se a aplicação apresentou o resultado esperado após cada interação.

---

## 4. Investigação de falhas na automação

Durante a execução, investiguei falhas que inicialmente impediam a conclusão de alguns testes. O processo envolveu analisar mensagens de erro, identificar a etapa em que a execução era interrompida e verificar se o problema estava no comportamento da aplicação ou na sincronização da automação.

### Investigação do carregamento das opções de clientes

**Comportamento observado:** o Playwright encontrava o campo de seleção de clientes, mas não conseguia selecionar uma opção dentro do tempo limite.

**Investigação:** verifiquei que o campo estava presente na página, mas as opções ainda não estavam disponíveis no momento da interação.

**Ajuste realizado:** implementei uma espera pela presença da primeira opção no dropdown antes de executar `selectOption()`.

### Investigação da atualização do histórico de transações

**Comportamento observado:** após realizar um depósito, a validação não encontrava imediatamente a transação correspondente no histórico.

**Investigação:** analisei o conteúdo da página e as linhas da tabela. Também identifiquei que a primeira linha de dados não representava necessariamente a transação mais recente.

**Ajuste realizado:** ajustei a localização das transações para identificar o registro correspondente ao valor depositado. Substituí a espera fixa de 2 segundos por uma verificação com `expect(...).toPass()`, que reabre a tela de transações e confere se o registro aparece, repetindo até o limite de tempo.

**Observação:** a espera fixa não eliminava a instabilidade. Em execuções repetidas, o teste falhou de forma intermitente (cerca de 2 em 5), provavelmente porque a lista às vezes abria sem o registro recém-criado. Após a mudança, o teste passou em 10 execuções consecutivas e a suíte completa passou com 13 testes aprovados.

### Diferenciação entre falha da aplicação e falha da automação

Essas investigações mostraram a importância de não classificar automaticamente toda falha de execução como defeito do produto. Foi necessário verificar se o problema estava no comportamento da aplicação, na disponibilidade dos elementos, na sincronização ou na estratégia de localização.

Os problemas identificados foram tratados como ajustes na automação. Não foram registrados defeitos de aplicação no Jira neste projeto, nem realizada classificação formal de severidade e prioridade.

---

## 5. Reteste e regressão

Após os ajustes nos testes, executei novamente os cenários afetados individualmente. Em seguida, executei a suíte completa para verificar se os ajustes mantinham a execução dos demais cenários, avaliando a consistência dos testes Customer e Manager em conjunto.

Não foi realizado um processo formal de reteste de defeitos de aplicação nem uma campanha independente de regressão. A validação final correspondeu à nova execução da suíte automatizada após os ajustes.

---

## 6. Resultado e conclusão

| Indicador | Resultado |
|---|---:|
| Total de testes executados | **13** |
| Testes aprovados | **13** |
| Testes reprovados | **0** |
| Taxa de aprovação | **100%** |
| Navegador | Chromium |
| Tempo total | **43,7 segundos** |

Após investigar as falhas de sincronização e de atualização das informações, foram realizados ajustes na estratégia de interação e localização dos elementos. Na validação final, a suíte completa apresentou 13 testes aprovados e nenhum reprovado.

O trabalho resultou na implementação de 8 cenários automatizados para a área Manager e na adequação dos testes de referência da área Customer. O projeto também permitiu aplicar conhecimentos de organização com POM, seletores, assertions, sincronização de elementos e investigação de falhas.

---

## 7. Tecnologias e ferramentas utilizadas

- **JavaScript:** linguagem utilizada na implementação dos testes.
- **Playwright:** automação de testes E2E e validação de comportamentos.
- **Page Object Model (POM):** organização e reutilização de elementos e interações.
- **Git e GitHub:** controle de versão e publicação das alterações.
- **Chromium:** navegador utilizado na execução da suíte.

---

## 8. Execução do projeto

Pré-requisito: Node.js instalado.

### Instalação

```bash
npm install
npx playwright install
```

### Executar os testes em modo headless

```bash
npx playwright test
```

### Executar em modo UI

```bash
npx playwright test --ui
```

### Executar em modo debug

```bash
npx playwright test --debug
```

### Gerar e visualizar o relatório HTML

```bash
npx playwright show-report
```

---

## 9. Pull Request

[Implementação de testes automatizados para a área Manager e ajustes nos testes Customer](https://github.com/mate-academy/qa_pw_wizard_bank_pom/pull/190)

Projeto desenvolvido como parte do meu portfólio de Quality Assurance, com foco em análise de requisitos, testes funcionais, automação E2E e investigação de falhas.