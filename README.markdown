# Gerenciamento de Salas de Aula

Este projeto é uma API RESTful desenvolvida em **Node.js** com **PostgreSQL** para gerenciar salas de aula. Ele permite realizar operações CRUD (Create, Read, Update, Delete) na tabela `salasdeaula`, que armazena informações como nome, capacidade, localização, descrição e status de remoção.

## Índice
- [Descrição](#descrição)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
- [Como Usar](#como-usar)
- [Testes](#testes)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Contribuição](#contribuição)
- [Licença](#licença)

## Descrição
A API fornece endpoints para gerenciar salas de aula em um banco de dados PostgreSQL. O módulo principal, `mdlSalasDeAula.js`, contém funções para listar, buscar, inserir, atualizar e excluir (de forma lógica, marcando como `removido = true`) salas de aula. A tabela `salasdeaula` possui as colunas: `salasDeAulaID` (chave primária), `nome`, `capacidade`, `localizacao`, `descricao` e `removido`.

## Funcionalidades
- **Listar todas as salas**: Retorna todas as salas não removidas, ordenadas por descrição.
- **Buscar sala por ID**: Retorna os detalhes de uma sala específica com base no `salasDeAulaID`.
- **Inserir nova sala**: Adiciona uma nova sala com nome, capacidade, localização e descrição.
- **Atualizar sala**: Atualiza os dados de uma sala existente.
- **Excluir sala**: Marca uma sala como removida (exclusão lógica).

## Pré-requisitos
- **Node.js** (versão 16 ou superior)
- **PostgreSQL** (versão 12 ou superior)
- **npm** (gerenciador de pacotes do Node.js)
- Ferramentas para testes de API (recomendado: [Postman](https://www.postman.com/) ou [Insomnia](https://insomnia.rest/))

## Instalação
1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   cd seu-repositorio
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Instale as dependências necessárias (se não estiverem no `package.json`):
   ```bash
   npm install express pg
   ```

## Configuração do Banco de Dados
1. Crie um banco de dados no PostgreSQL:
   ```sql
   CREATE DATABASE gerenciador_salas;
   ```

2. Crie a tabela `salasdeaula`:
   ```sql
   CREATE TABLE salasdeaula (
       "salasDeAulaID" SERIAL PRIMARY KEY,
       nome VARCHAR(100) NOT NULL,
       capacidade INTEGER NOT NULL,
       localizacao VARCHAR(100),
       descricao TEXT,
       removido BOOLEAN DEFAULT FALSE
   );
   ```

3. Configure a conexão com o banco no arquivo `databaseConfig.js`:
   ```javascript
   const { Pool } = require('pg');

   const pool = new Pool({
       user: 'seu_usuario',
       host: 'localhost',
       database: 'gerenciador_salas',
       password: 'sua_senha',
       port: 5432,
   });

   module.exports = pool;
   ```

4. Teste a conexão:
   ```bash
   node -e "require('./databaseConfig').connect((err) => { console.log(err || 'Conexão OK'); })"
   ```

## Como Usar
1. Inicie o servidor:
   ```bash
   node app.js
   ```
   O servidor estará rodando em `http://localhost:3000`.

2. Use os seguintes endpoints para interagir com a API:
   - **GET /salas**: Lista todas as salas não removidas.
   - **GET /salas/:id**: Busca uma sala pelo `salasDeAulaID`.
   - **POST /salas**: Cria uma nova sala. Exemplo de corpo:
     ```json
     {
         "nome": "Sala 101",
         "capacidade": 30,
         "localizacao": "Prédio A",
         "descricao": "Sala com projetor",
         "removido": false
     }
     ```
   - **PUT /salas/:id**: Atualiza uma sala existente. Exemplo de corpo:
     ```json
     {
         "nome": "Sala 101 Atualizada",
         "capacidade": 35,
         "localizacao": "Prédio B",
         "descricao": "Sala atualizada",
         "removido": false
     }
     ```
   - **DELETE /salas/:id**: Marca uma sala como removida.

## Testes
Para verificar se o projeto está funcionando corretamente:
1. Inicie o servidor:
   ```bash
   node app.js
   ```

2. Use o Postman ou Insomnia para testar os endpoints acima.
   - Exemplo de teste para GET `/salas`:
     - Requisição: `GET http://localhost:3000/salas`
     - Resposta esperada: Array de salas (ex.: `[{ "salasDeAulaID": 1, "nome": "Sala 101", ... }]`).
   - Exemplo de teste para POST `/salas`:
     - Requisição: `POST http://localhost:3000/salas` com o corpo JSON acima.
     - Resposta esperada: `{ "msg": "ok", "linhasAfetadas": 1 }`.

3. Verifique o banco de dados após cada operação:
   ```sql
   SELECT * FROM salasdeaula;
   ```

4. (Opcional) Crie um script de teste com Jest:
   ```bash
   npm install --save-dev jest
   ```
   Crie um arquivo `salas.test.js` (veja exemplos na seção de testes do código).

## Estrutura do Projeto
```
seu-repositorio/
├── databaseConfig.js      # Configuração da conexão com o PostgreSQL
├── mdlSalasDeAula.js      # Módulo com funções CRUD para salasdeaula
├── app.js                 # Arquivo principal do servidor
├── package.json           # Dependências e scripts do projeto
└── README.md              # Documentação do projeto
```

## Contribuição
1. Faça um fork do repositório.
2. Crie uma branch para sua feature:
   ```bash
   git checkout -b minha-feature
   ```
3. Commit suas alterações:
   ```bash
   git commit -m "Adiciona minha feature"
   ```
4. Envie para o repositório remoto:
   ```bash
   git push origin minha-feature
   ```
5. Abra um Pull Request no GitHub.

## Licença
Este projeto está licenciado sob a [MIT License](LICENSE).