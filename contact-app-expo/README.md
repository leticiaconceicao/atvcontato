# Contact App (Expo) - Atividade 03 - Mobile

Este projeto é uma implementação exemplo para a atividade descrita no PDF. Ele usa Expo (React Native), Firebase Authentication e axios para consumir a API de contatos indicada (`http://professornilson.com/testeservico/clientes`).

## Funcionalidades
- Login com Firebase (email/senha)
- Cadastro de usuário no Firebase
- Listar contatos via GET
- Cadastrar novo contato via POST
- Alterar contato via PUT /clientes/{id}
- Excluir contato via DELETE /clientes/{id}

## Como usar (resumo)
1. Instale o Expo CLI (node + npm já instalados):
   ```bash
   npm install -g expo-cli
   ```
2. No diretório do projeto, instale dependências:
   ```bash
   npm install
   ```
3. Configure o Firebase: edite `firebaseConfig.js` e substitua `YOUR_API_KEY`, etc., pelos dados do seu projeto Firebase (Console -> Web App).
4. Rode o projeto:
   ```bash
   npm start
   ```
5. Abra no Expo Go (Android/iOS) ou emulador.

## Observações importantes
- A URL da API (`http://professornilson.com/testeservico/clientes`) foi usada conforme solicitado pelo enunciado.
- A API pode retornar campos com nomes variantes (por isso o código tenta `item.nome || item.NOME || item.Nome`, etc.).
- Para enviar o projeto ao GitHub: crie um repositório, adicione os arquivos, commit e push. Exemplo:
  ```bash
  git init
  git add .
  git commit -m "Atividade 03 - App de contatos com Firebase + Axios"
  git branch -M main
  git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
  git push -u origin main
  ```

Se quiser que eu já crie um README mais detalhado, arquivos adicionais ou um arquivo .gitignore com o padrão Expo, aviso e eu adiciono.