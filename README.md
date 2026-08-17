# iRepair dashboard de ordens de serviço

O sistema busca permitir a criação e visualização de cards de serviço para uso de assistencias tecnicas. Desse modo o tecnico pode registrar o cliente, o modelo e o issue, visualizando cada OS como um card, podendo separar as concluidas, abertas e as que estão em trabalho atualmente. É adicionado clientes associados a cada OS contendo informações de contato e são mostradas em um dashboard. 

Antes de usar o projeto, crie o .env preenchendo com os dados de .env.example na raiz do projeto, para executar basta executar `docker compose up`.

## Descrição do Funcionamento

O sistema, estruturado em forma de monorepo, conta com api que gerencia os dados e client que faz as requisições e gerencia  a parte visual em uma interface simples. 

Além do login os sitema conta com 3 páginas: Dashboard, que mostra o numero de ordens de serviço por status e cada OS permitindo filtragem; Clientes, que permite a adição, exclusão e visualização de clientes com suas informaçãoe de contato e Ordens de serviço, que permite a criação e deleção das OS existentes.

Além das páginas acima, há a pagina de login, para a qual o usuario sem os tokens é direcionado, nele deve ser preenchido o email e senha, caso não haja cadastro há um link que leva a página de registro.

As operações de atualização de status e deleção de OSs só podem ser realizadas em sua página propria, não sendo permitidas no dashboard, que deve ser usado somente para visualização.

### Tecnologias 
O client opera usando framework react, para gerenciar o virtual dom, para melhor desenvolvimento e performance, sendo usado com typescript em um projeto vite. O CSS é feito interamente por meio do tailwind.

Para navegar entre as páginas é usado o ReactRouter, e as requisições da api são feitas por meio de uma intância do axios com withCrendetials, para enviar os cookies de autenticação. É usado um inteceptor para pegar erros de 401 e tentar regerar o token se possível.

Atualmente a api suporto filtro de status de service orders por meio de query ?status e Get /service-orders, também suporta atualização de dados de clientes, e ordens de serviço, contudo o front-end implementou somente atualização de status.

Para melhor confiabilidade e permitir facil configuração o sistema roda em produção em conteiners por meio do docker, que realiza a build e a conexão entre eles por meio do compose.

## Api

A api, desnvolvida em nodejs usando typescript com express para receber as requisições permite operações de CRUD (criar, ler, atualizar e deletar) com clientes e ordens, havendo entre eles uma relação de 1:N respectivamente.

Para armazenagem dos dados é utilizado prisma, se conectando a uma DB mysql, tendo historico de alterações no schema nas migrations.

Ela utiliza de um middleware, que intercepta todas as rotas --com exceção de /auth/register e /auth/login-- garantindo que é enviado junto com a requisição um token de acesso válido, sendo que do contrario, é respondido erro de status 401 Unauthorized.

É recomendado usar tempos mais curtos para o JWT de acesso, como 15 minutos, para manter o login por mais tempo é usado um token de refresh com tempo maior, sendo usado uma rota para validar tal token e emitir um novo acesso.

### Guia de rotas 

**Clientes**

O objeto cliente é definido como tipo a seguir, sendo dessa forma enviado como resposta nas rotas
```
{
    id:number;
    name:string;
    email:string;
    phone:string;
    createdAt:string;
}
```

**Get /clients** 
Retorna todao os clientes criados, não recebe corpo, somente os cookies de autenticação.

**Get /clients/:id**
Retorna o cliente com id especificado, caso não exista cliente com tal id retorna 404 com json de erro

**Post /clients**
Cria um clientes com os dados enviados no corpo da requisição, não recebe id, nem createdAt, essas são propriedades gerenciadas pelo banco. Exemplo de body:
```
{
    "name":"Mateus Marques;
    "email":"mateusmq19@gmail.com";
    "phone":"31987854590";
}
```
**Delete /clients/:id**
Deleta o cliente de id especificado, em caso de sucesso não Retorna corpo, em erro retorna 404 de status com mensagem.

**Put /clients/:id**
Atualiza o cliente com tal id usando as informações enviadas no body, consegue atualizar enviando somente as propriedades novas e mantendo as antigas. Exemplo:
```
{
    "email":"matmarques12@outlook.com";
    "phone":"31999998888";
}
```
---
**Ordens de Serviço**

Tem seu objeto da seguinte forma, enviado como tal nas respostas de Get, Post e Put 
```
ServiceOrderStatus = "open" | "inProgress" | "done";
{
    id: number;
    clientId: number;
    device: string;
    issue: string;
    status: ServiceOrderStatus;
    createdAt: Date;
}
```

**Get /service-orders** 
Retorna todas as OSs criadas, aceita query ?status para filtrar pelo estado da tarefa, não recebe corpo.

**Get /service-orders/:id**
Retorna a tarefa com id especificado, caso não exista tarefa com tal id retorna 404 com json de erro

**Post /service-orders**
Cria uma service-orders com os dados enviados no corpo da requisição, não recebe id e createdAt, esses são gerenciados pelo banco. Exemplo de body:
```
{
    "clientId": 2;
    "device": "Samsung A53";
    "issue": "Bateria descarregando rapidamente";
    "status": "open";
}
```
**Delete /service-orders/:id**
Deleta a tarefa de id especificado, em caso de sucesso não Retorna corpo, em erro retorna 404 de status com mensagem.

**Put /service-orders/:id**
Atualiza a tarefa com tal id usando as informações enviadas no body, consegue atualizar enviando somente as propriedades novas e mantendo as antigas. Exemplo 
```
{
    "status": "inProgress";
}
```
---

**Auth**

rotas usadas para autenticação, usa principalente o objeto user guardado deste modo:
```
{
    id: number;
    email: string ;
    passwordHash: string;
}
```
**Post /auth/register**
Recebe email e senha e guarda o usuaário, permitindo que este faça login posteriormente, retorna o proprio user como resposta. Exemplo:
```
{
    "email": "user123@email.com";
    "password": "123456";
}
```
**Post /auth/login**
Recebe o mesmo corpo de register, se usario existir e as informações forem corretas retorna o proprio usario como resposta junto com um cookie httpolny para acesso e outro para refresh.

**Post /auth/logout**
não recebe nem retorna corpo, ao receber uma requisição limpa os cokkies de autenticação

**Get /auth/me**
não recebe corpo, somente o cookie de autenticação, é a unica rota protegida pelo midleware no auth, retorna as informações do user presentes no cookie.

**Post /auth/refresh**
recebe o cookie de refresh, verifica se o mesmo é valido, caso o for retorna usuario junto de um novo token de acesso, sem ser necessário enviar outras informações
