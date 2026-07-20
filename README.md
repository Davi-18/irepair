# iRepair dashboard de orden de serviço

O sistema busca permitir a criação e visualização de cards de serviço para uso de assistencias tecnicas. Desse modo o tecnico pode registrar o cliente, o modelo e o issue, visualizando cada OS como um card, podendo separar as concluidas, abertas e as que estão em trabalho atualmente. É adicionado clientes associados a cada OS contendo informações de contato e são mostradas em um dashboard. 

## Features

O sistema possui interface simples, contando 3 paginas, Dashboard, que mostra o numero de ordens de serviço por status e cada OS permitindo filtragem; Clientes, que permite a adição, exclusão e visualização de clientes com suas informaçãoe de contato e Ordens de serviço, que permite a criação e deleção das OS existentes.

Cada ordem é associada a um cliente, sendo este selecionado entre os clientes cadastrados no momento do preenchimento do formulario.

## Quesitos Técnicos

O projeto utiliza do vite com framework React para poder gerenciar o virtual dom e garantir uma pagina permorfatica e responsiva, para facilitar o desenvolvimento e gerar uma aplicação mais previsivel foi utilizado o typescript para desenvolvimento da logica.

Para fazer a estilização da pagina foi usada inteiramente o tailwind-css visando estilizar cada componente diretamente, o que torna o estilo mais limpo e evita por exemplo o acumulo de "codigo morto" no caso de componentes removidos no futuro.

As paginas são gerenciadas pelo react router, mantendo a pagina sem atualizar renderizando os dados necessários e mantendo um layout padrão, melhorando o desenvolvimento e a performance.

O sistema opera no front end fazendo chamadas a api disponibilizada para o trainee, usando verificação com o token, utiliza-se os metodos http para receber e enviar dados por meio da api REST, que armazena os dados, permitindo persitência.
