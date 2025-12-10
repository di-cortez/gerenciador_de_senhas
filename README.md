# Gerenciador de Senhas - Projeto Final XDES03

Este repositório contém o projeto final da disciplina **XDES03 - Programação Web**, ministrada na Universidade Federal de Itajubá (UNIFEI).

O projeto consiste em uma aplicação Fullstack para gerenciamento de senhas pessoais, permitindo que usuários se cadastrem, façam login e gerenciem suas credenciais de forma segura. O sistema utiliza arquivos para persistência de dados e implementa autenticação via Token.

## 👥 Integrantes

**[DIEGO SILVA CORTEZ]** - [GitHub](https://github.com/di-cortez)

---

## Screenshots

### Tela de Login (Com Validação de Erro)
![Tela de Login](./screenshots/login.png)

### Dashboard de Senhas
![Dashboard](./screenshots/dashboard.png)

---

## Tecnologias Utilizadas

O projeto foi dividido em duas camadas principais (Frontend e Backend) seguindo a arquitetura REST.

### Frontend (Interface)
* **React.js (via Vite):** Biblioteca para construção da interface reativa.
* **TypeScript:** Para tipagem estática e segurança no código.
* **CSS Modules:** Para estilização escopada e organizada.
* **React Router DOM:** Para gerenciamento de rotas.

### Backend (API)
* **Node.js & Express:** Framework para criação das rotas da API.
* **File System (fs):** Persistência de dados em arquivos JSON.
* **JWT (JSON Web Token):** Autenticação e proteção de rotas privadas.
* **Bcrypt:** Criptografia (hash) das senhas dos usuários.
* **Yup:** Validação de dados de entrada.
* **CORS:** Comunicação entre Frontend e Backend.
* **Dotenv:** Gerenciamento de variáveis de ambiente.

---

## Funcionalidades Implementadas

### Autenticação e Segurança
* Cadastro de usuários (com verificação de e-mail único).
* Login seguro com geração de Token JWT.
* Criptografia de senha antes de salvar.
* Validação de campos obrigatórios (Frontend e Backend).

### Gerenciamento de Sessão
* Proteção de rotas (Middleware) que impede acesso não autorizado.
* Armazenamento de Token no LocalStorage.

### CRUD de Senhas
* **Create:** Adicionar nova senha de serviço.
* **Read:** Listar apenas as senhas do usuário logado.
* **Update:** Editar credenciais existentes.
* **Delete:** Remover senhas.

### API Externa
* **Weather Widget:** Integração com API de clima para exibir a temperatura da cidade do usuário no Dashboard.

---

## ⚙️ Como Executar o Projeto

Para rodar o projeto, você precisará de dois terminais abertos simultaneamente.

### Pré-requisitos
* Node.js instalado (Versão 16 ou superior).

### 1. Configurando o Backend

1.  Acesse a pasta do backend:
    ```bash
    cd backend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  **Variáveis de Ambiente:** Crie um arquivo `.env` na raiz da pasta `backend` e adicione:
    ```env
    JWT_SECRET=sua_chave_secreta_aqui
    ```
4.  Inicie o servidor (Porta 3031):
    ```bash
    npm start
    # ou
    node server.js
    ```

### 2. Configurando o Frontend

1.  Acesse a pasta do frontend:
    ```bash
    cd frontend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie a aplicação React:
    ```bash
    npm run dev
    ```
4.  Acesse o link gerado (geralmente `http://localhost:5173`) no seu navegador.

---

## 📄 Licença 
MIT