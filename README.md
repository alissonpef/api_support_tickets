<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
<div align="center">

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![License: MIT][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

</div>

<!-- PROJECT HEADER -->
<br />
<div align="center">
  <h1>API Support Tickets</h1>

  <p>
    <strong>Zero-dependency Node.js REST API for managing support tickets with JSON file persistence.</strong>
  </p>

  <p>
    <a href="#about-the-project">About</a>
    &middot;
    <a href="#built-with">Tech Stack</a>
    &middot;
    <a href="#getting-started">Getting Started</a>
    &middot;
    <a href="#usage">Usage</a>
    &middot;
    <a href="#project-structure">Project Structure</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary><strong>Table of Contents</strong></summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

---

## About The Project

This project implements a RESTful HTTP server for creating, listing, updating, closing, and deleting support tickets using only Node.js built-in modules (`node:http`, `node:fs/promises`, and `node:crypto`).

Incoming requests pass through a JSON body parser middleware and a custom regex-based route matcher that extracts path parameters and query string filters. Ticket records are stored in memory and persisted asynchronously to a local `db.json` file.

### Built With

- [![Node.js][nodejs-shield]][nodejs-url]
- [![JavaScript][javascript-shield]][javascript-url]
- [![ESLint][eslint-shield]][eslint-url]
- [![Prettier][prettier-shield]][prettier-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
git clone https://github.com/alissonpef/api_support_tickets.git
cd api_support_tickets

# Install dev dependencies (ESLint and Prettier)
npm install
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## Usage

```bash
# Run the server in watch mode (port 3456)
npm run dev

# Lint check
npm run lint

# Format code
npm run format
```

### Endpoints

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/tickets` | Create a new support ticket |
| `GET` | `/tickets` | List tickets (supports optional `?status=` query filter) |
| `PUT` | `/tickets/:id` | Update a ticket's equipment or description |
| `PATCH` | `/tickets/:id/close` | Mark a ticket as closed with an optional solution |
| `DELETE` | `/tickets/:id` | Remove a ticket by ID |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## Project Structure

```text
├── assets/                     # Project logo
├── src/
│   ├── controllers/tickets/    # Route handlers (create, index, update, update-status, remove)
│   ├── database/               # JSON file persistence layer
│   ├── middlewares/            # JSON body parser and route dispatcher
│   ├── routes/                 # Route definitions and path matching
│   ├── utils/                  # Query string and route parameter parsers
│   └── server.js               # HTTP server entrypoint (port 3456)
├── eslint.config.js            # ESLint configuration
├── LICENSE                     # MIT License
├── package.json                # Project metadata and scripts
└── README.md                   # Project documentation
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## Contributing

Contributions are welcome. Follow the workflow below:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Run tests and linter checks to ensure everything passes
4. Commit your changes (`git commit -m 'feat: add xyz support'`)
5. Push to the branch (`git push origin feature/your-feature`)
6. Open a **Pull Request**

### Contributors

<a href="https://github.com/alissonpef/api_support_tickets/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=alissonpef/api_support_tickets" alt="Project Contributors" />
</a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## License

Distributed under the **MIT** License. See [`LICENSE`](LICENSE) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## Contact

**Álisson Pereira Ferreira**

- Email: [alissonpef@gmail.com](mailto:alissonpef@gmail.com)
- LinkedIn: [linkedin.com/in/alisson-pereira-ferreira](https://www.linkedin.com/in/alisson-pereira-ferreira/)
- GitHub: [@alissonpef](https://github.com/alissonpef)

Repository: [https://github.com/alissonpef/api_support_tickets](https://github.com/alissonpef/api_support_tickets)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

Made with ❤️ by **Alisson Pereira**.

<!-- MARKDOWN SHIELDS & URL REFERENCES -->

[contributors-shield]: https://img.shields.io/github/contributors/alissonpef/api_support_tickets.svg?style=for-the-badge
[contributors-url]: https://github.com/alissonpef/api_support_tickets/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/alissonpef/api_support_tickets.svg?style=for-the-badge
[forks-url]: https://github.com/alissonpef/api_support_tickets/network/members
[stars-shield]: https://img.shields.io/github/stars/alissonpef/api_support_tickets.svg?style=for-the-badge
[stars-url]: https://github.com/alissonpef/api_support_tickets/stargazers
[issues-shield]: https://img.shields.io/github/issues/alissonpef/api_support_tickets.svg?style=for-the-badge
[issues-url]: https://github.com/alissonpef/api_support_tickets/issues
[license-shield]: https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge
[license-url]: LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/alisson-pereira-ferreira/
[nodejs-shield]: https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
[nodejs-url]: https://nodejs.org/
[javascript-shield]: https://img.shields.io/badge/JavaScript-ESM-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[javascript-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
[eslint-shield]: https://img.shields.io/badge/Linter-ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white
[eslint-url]: https://eslint.org/
[prettier-shield]: https://img.shields.io/badge/Formatter-Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black
[prettier-url]: https://prettier.io/
