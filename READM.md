# Testes Automatizados com Playwright – Cadastro de Usuários

Este projeto contém uma página web simples com um formulário de cadastro e uma lista dinâmica, além de um conjunto de testes automatizados feitos com Playwright.

---

##  Funcionalidades da Página

- Cadastro de usuários com:
  - Nome
  - Email
  - Senha
- Lista dinâmica exibindo cadastros
- Validação de campos obrigatórios
- Bloqueio de cadastros duplicados
- Botão “Limpar” para remover todos os registros

---

##  Testes Criados no Playwright

1. **Carregamento inicial**  
   Verifica se os elementos principais aparecem ao abrir a página.

2. **Validação de campos obrigatórios**  
   Garante que uma mensagem de erro apareça quando enviar o formulário vazio.

3. **Cadastro bem-sucedido**  
   Preenche o formulário e verifica se o usuário aparece na lista.

4. **Evitar cadastros duplicados**  
   Testa se o sistema impede cadastrar a mesma pessoa duas vezes.

5. **Limpar lista de cadastros**  
   Clica em “Limpar” e verifica se a lista fica vazia.

---

##  Como Rodar os Testes

### 1️ Instale as dependências

```bash
npm install
