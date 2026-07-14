<a id="readme-top"></a>

<!-- ESCUDOS DO PROJETO -->

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<!-- LOGOTIPO DO PROJETO -->
<br />
<div align="center">
  <a href="https://github.com/alissonpef/API-Support-Tickets">
    <img src="assets/logo.png" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">API Support Tickets</h3>

  <p align="center">
    Uma API RESTful minimalista para gerenciamento de tickets de suporte.
    <br />
    <a href="https://github.com/alissonpef/API-Support-Tickets"><strong>Explore a documentação »</strong></a>
    <br />
    <br />
    <a href="https://github.com/alissonpef/API-Support-Tickets/issues/new?labels=bug&template=bug-report---.md">Reportar Bug</a>
    &middot;
    <a href="https://github.com/alissonpef/API-Support-Tickets/issues/new?labels=enhancement&template=feature-request---.md">Solicitar Recurso</a>
  </p>
</div>

<!-- ÍNDICE -->
<details>
  <summary>Índice</summary>
  <ol>
    <li>
      <a href="#sobre-o-projeto">Sobre O Projeto</a>
      <ul>
        <li><a href="#construído-com">Construído Com</a></li>
      </ul>
    </li>
    <li>
      <a href="#começando">Começando</a>
      <ul>
        <li><a href="#pré-requisitos">Pré-requisitos</a></li>
        <li><a href="#instalação">Instalação</a></li>
      </ul>
    </li>
    <li><a href="#uso">Uso</a></li>
    <li><a href="#contribuindo">Contribuindo</a></li>
    <li><a href="#licença">Licença</a></li>
    <li><a href="#contato">Contato</a></li>
  </ol>
</details>

<!-- SOBRE O PROJETO -->

## Sobre O Projeto

Uma API RESTful minimalista para gerenciamento de tickets de suporte, construída com Node.js usando apenas o módulo nativo `http` (ES Modules). Este repositório é ideal como projeto didático, protótipo ou microserviço local — os dados são persistidos localmente.

O objetivo principal é fornecer endpoints simples para criar e listar tickets de suporte. A implementação evita frameworks externos de propósito, para deixar o funcionamento do servidor, roteamento e persistência mais explícitos.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

### Construído Com

- [![Node.js][Node.js]][Node-url]
- [![JavaScript][JavaScript]][JavaScript-url]

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- COMEÇANDO -->

## Começando

Para ter uma cópia local rodando e funcionando siga estes passos simples.

### Pré-requisitos

- Node.js v18+ (recomendado)

### Instalação

1. Clone o repositório
   ```sh
   git clone https://github.com/alissonpef/API-Support-Tickets.git
   ```
2. Instale as dependências (para lint e formatação)
   ```sh
   cd API-Support-Tickets
   npm install
   ```
3. Inicie o servidor
   ```sh
   npm run dev
   ```

O servidor ficará disponível em `http://localhost:3456`.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- EXEMPLOS DE USO -->

## Uso

### Criar ticket (POST /tickets)

```bash
curl -X POST http://localhost:3456/tickets \
  -H 'Content-Type: application/json' \
  -d '{"equipment":"Computador","description":"Não liga","user_name":"Alisson"}'
```

### Listar tickets abertos (GET /tickets)

```bash
curl 'http://localhost:3456/tickets?status=open'
```

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- CONTRIBUINDO -->

## Contribuindo

As contribuições são o que tornam a comunidade open source um lugar tão incrível para aprender, inspirar e criar. Qualquer contribuição que você fizer será **muito apreciada**.

Se você tiver alguma sugestão que tornaria isso melhor, por favor faça o fork do repositório e crie um pull request. Você também pode simplesmente abrir uma issue com a tag "enhancement".
Não se esqueça de dar uma estrela ao projeto! Obrigado novamente!

1. Faça o Fork do Projeto
2. Crie a sua Branch de Funcionalidade (`git checkout -b feature/FuncionalidadeIncrivel`)
3. Commit suas Mudanças (`git commit -m 'Adicione alguma FuncionalidadeIncrivel'`)
4. Faça o Push para a Branch (`git push origin feature/FuncionalidadeIncrivel`)
5. Abra um Pull Request

### Principais contribuidores:

<a href="https://github.com/alissonpef/API-Support-Tickets/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=alissonpef/API-Support-Tickets" alt="imagem contrib.rocks" />
</a>

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- LICENÇA -->

## Licença

Distribuído sob a Licença MIT. Veja `LICENSE` para mais informações.

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

<!-- CONTATO -->

## Contato

Alisson Pereira Ferreira - alissonpef@gmail.com - [LinkedIn](https://www.linkedin.com/in/alisson-pereira-ferreira/)

Link do Projeto: [https://github.com/alissonpef/API-Support-Tickets](https://github.com/alissonpef/API-Support-Tickets)

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>

---

Made with ❤️ by **Alisson Pereira**.

<!-- MARKDOWN LINKS & IMAGES -->

[contributors-shield]: https://img.shields.io/github/contributors/alissonpef/API-Support-Tickets.svg?style=for-the-badge
[contributors-url]: https://github.com/alissonpef/API-Support-Tickets/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/alissonpef/API-Support-Tickets.svg?style=for-the-badge
[forks-url]: https://github.com/alissonpef/API-Support-Tickets/network/members
[stars-shield]: https://img.shields.io/github/stars/alissonpef/API-Support-Tickets.svg?style=for-the-badge
[stars-url]: https://github.com/alissonpef/API-Support-Tickets/stargazers
[issues-shield]: https://img.shields.io/github/issues/alissonpef/API-Support-Tickets.svg?style=for-the-badge
[issues-url]: https://github.com/alissonpef/API-Support-Tickets/issues
[license-shield]: https://img.shields.io/github/license/alissonpef/API-Support-Tickets.svg?style=for-the-badge
[license-url]: https://github.com/alissonpef/API-Support-Tickets/blob/master/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/alisson-pereira-ferreira/
[Node.js]: https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white
[Node-url]: https://nodejs.org/
[JavaScript]: https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E
[JavaScript-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
