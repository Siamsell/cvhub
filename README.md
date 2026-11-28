# CVHub — Engineer Profiles Platform

<p align="center">
  <strong>A lightweight web platform for managing and presenting professional CV profiles.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-yellow?logo=javascript" />
  <img src="https://img.shields.io/badge/HTML5-Frontend-orange?logo=html5" />
  <img src="https://img.shields.io/badge/CSS3-Styling-blue?logo=css3" />
  <img src="https://img.shields.io/badge/CI%2FCD-GitLab-orange?logo=gitlab" />
</p>

---

## Overview

**CVHub** is a web application designed to display and organize professional profiles in a structured and accessible format.

The platform uses JSON files to store professional information, including personal details, education, skills and professional experience.

It combines a dynamic JavaScript interface, structured data validation and an automated CI/CD pipeline.

## Project Architecture & Workflow

The following diagram provides a complete overview of the CVHub architecture, the responsibility of each file, the application workflow and the CI/CD pipeline.

<p align="center">
  <img src="cvhub-overview.png" alt="CVHub complete project architecture and workflow" width="100%">
</p>

## Features

- **Professional Profiles:** Display structured engineer and developer profiles.
- **JSON-Based Data:** Organize profile information using JSON files.
- **Dynamic Rendering:** Retrieve and display CV information with JavaScript.
- **Responsive Interface:** Present professional information through a web interface.
- **Data Validation:** Check required fields in CV data.
- **Automated CI/CD:** Automate validation and build preparation using GitLab CI/CD.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Interface styling |
| JavaScript | Application logic |
| JSON | Profile data storage |
| Node.js | Validation scripts |
| Git | Version control |
| GitLab CI/CD | Automated pipeline |

## Project Structure

```text
CVHub/
│
├── .gitlab-ci.yml
├── index.html
├── style.css
├── app.js
├── validate.js
├── package.json
├── README.md
├── cvhub-overview.png
│
└── cvs/
    ├── list.json
    ├── template.json
    └── ... CV profile files
```

## Getting Started

### Prerequisites

- Git
- Node.js
- A modern web browser

### Installation

Clone the repository:

```bash
git clone https://github.com/Siamsell/cvhub.git
```

Navigate to the project directory:

```bash
cd cvhub
```

Install dependencies:

```bash
npm install
```

Open `index.html` in your browser or use the VS Code Live Server extension.

## Validation

CVHub includes a validation script to check JSON files and required fields.

Run:

```bash
npm test
```

This executes:

```bash
node validate.js
```

## CI/CD Pipeline

The project integrates GitLab CI/CD to automate the development workflow.

The pipeline consists of three main stages:

1. **Test:** Validate CV data and check required fields.
2. **Build:** Prepare the application files for deployment.
3. **Deploy:** Publish the application using GitLab Pages.

Pipeline configuration is defined in `.gitlab-ci.yml`.

## Version Control

The project is maintained on both platforms:

- [GitHub Repository](https://github.com/Siamsell/cvhub)
- [GitLab Repository](https://gitlab.com/siham-sellami/cvhub)

## Future Improvements

- Advanced profile search and filtering.
- Profile editing interface.
- PDF CV export.
- Authentication and user management.
- Additional profile customization options.

## Author

**Siham Sellami**

Software Engineer | Master's Student in Software Engineering

- GitHub: [@Siamsell](https://github.com/Siamsell)
- GitLab: [siham-sellami](https://gitlab.com/siham-sellami)

---

