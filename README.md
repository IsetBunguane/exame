 Gestão de Imóveis 

Aplicação desenvolvida em Node.js + Express + MongoDB para o exame de Programação Móvel (3º Ano, 2º Semestre).


Descrição do Projeto
Este projeto implementa uma API RESTful segura para gerenciar imóveis.  
Cada usuário pode criar, listar, consultar e excluir apenas os seus próprios imóveis, garantindo isolamento e segurança dos dados.

Além disso, a aplicação inclui uma página inicial estilizada (EJS + CSS) que apresenta informações sobre o projeto e os membros do grupo.


 Autenticação
Foi escolhida a Opção B: JWT próprio  
- Usuários podem se cadastrar e fazer login.  
- Um token JWT é gerado e deve ser enviado no header `Authorization: Bearer <token>`.  
- Todas as rotas da API estão protegidas por middleware de autenticação.  
- Um usuário nunca consegue acessar ou excluir dados de outro usuário.

Equipe
Carla Cossa – Nº 2023264

Felix Conge – Nº 2023304

Iset Bunguane – Nº 2023260

Liton Tembe – Nº 2023254

