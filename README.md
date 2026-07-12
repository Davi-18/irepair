# iRepair dashboard de orden de serviço

O sistema busca permitir a criação e visualização de cards de serviço para uso de assistencias tecnicas. Desse modo o tecnico pode registrar o cliente, o modelo e o defeito, visualizando cada OS como um card, podendo separar as concluidas, abertas e as que estão em trabalho atualmente.

## Features

O sistema possui interface simples, contando com um botão de adicionar +, que abre um forms estilo card para preencher com os dados da OS, sendo necessário preencher todos os campos, e podendo ou não alterar seu estado inicial (por padrão aberto). 

Após adicionada a OS aparece como um card, mostrando sua informações além da data e hora de criação. Para atualizar seu estado basta clicar sobre ele que é aberto um menu para ser alterado, a ordem pode ser excluida pelo botão de X no canto inferior direito.

Além disso, no cabeçalho além do botão + temos o botão filtrar, que ao ser pressionado começa a mostrar somente os cards das tags com o estado especificado (por padrão aberto) para alterar o filtro basta clicar em cima do mesmo modo que o card da OS e para remover o filtro há um pequeno x ao lado da tag.

## Quesitos Técnicos

O projeto utiliza do vite com framework React para poder gerenciar o virtual dom e garantir uma pagina permorfatica e responsiva, para facilitar o desenvolvimento e gerar uma aplicação mais previsivel foi utilizado o typescript para desenvolvimento da logica.

Para fazer a estilização da pagina foi usada inteiramente o tailwind-css visando estilizar cada componente diretamente, o que torna o estilo mais limpo e evita por exemplo o acumulo de "codigo morto" no caso de componentes removidos no futuro.

Por equanto o sistema opera somente no front-end armezenando os dados exclusivamente com os estados gerenciados pelo React, não possuindo ainda persistencia de memoria nem contato com APIs ou bancos de dados, o que ao longo do desenvolvimento sera incrementado.
