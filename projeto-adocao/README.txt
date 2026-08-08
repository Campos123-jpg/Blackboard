PROJETO DE ADOÇÃO DE ANIMAIS
============================

ESTRUTURA
---------
Projeto-Adocao/
│
├── server.js
├── animais.json
├── package.json
├── README.txt
│
└── public/
    ├── index.html
    ├── style.css
    └── script.js


COMO EXECUTAR
-------------

1. Instale o Node.js caso ainda não tenha.

2. Abra esta pasta no VS Code.

3. Abra o terminal do VS Code.

4. Confirme que está na pasta que contém o arquivo server.js.

5. Execute:

   npm install

6. Depois execute:

   npm start

7. Deve aparecer:

   Servidor rodando em http://localhost:3000

8. Abra no navegador:

   http://localhost:3000


O QUE O PROJETO FAZ
-------------------

- Lista os animais cadastrados no animais.json.
- Permite cadastrar novos animais.
- Salva os novos animais no animais.json.
- Permite excluir animais.
- Possui formulário responsivo.
- Possui cards para os animais.
- Usa uma API REST com Express.
- O frontend e a API são servidos pelo mesmo servidor.


ENDPOINTS DA API
----------------

GET     /animais
GET     /animais/:id
POST    /animais
DELETE  /animais/:id


IMPORTANTE
----------

Não abra o index.html diretamente com duplo clique.

Use:

http://localhost:3000

Assim o frontend será carregado pelo Express e o JavaScript conseguirá acessar a API corretamente.
