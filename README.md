# CVHub — Engineer Profiles Platform

<p align="center">
  <strong>A collaborative web platform for managing and presenting professional CV profiles, powered by automated CI/CD workflows.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-yellow?logo=javascript" />
  <img src="https://img.shields.io/badge/HTML5-Frontend-orange?logo=html5" />
  <img src="https://img.shields.io/badge/CSS3-Styling-blue?logo=css3" />
  <img src="https://img.shields.io/badge/CI%2FCD-GitLab-orange?logo=gitlab" />
  <img src="https://img.shields.io/badge/Version_Control-Git-black?logo=git" />
</p>

---

## Overview

**CVHub** is a web application designed to manage, organize and display professional CV profiles through a dynamic web interface.

The project combines frontend development, structured JSON data management, automated validation and a CI/CD pipeline.

Beyond its application features, CVHub demonstrates a collaborative software development workflow based on Git, GitLab CI/CD, GitHub, Forks and Merge Requests.

## Project Architecture & Workflow

The following diagram illustrates the application architecture, the role of each source file, the data flow and the CI/CD pipeline.

<p align="center">
  <img src="cvhub-overview.png" alt="CVHub project architecture, application workflow and CI/CD pipeline" width="100%">
</p>

## Key Features

- **Professional CV Management:** Organize and display professional profiles.
- **Dynamic Rendering:** Retrieve CV information from JSON files using JavaScript.
- **Structured Data:** Separate profile information from frontend code.
- **Automated Validation:** Check CV files and required fields using Node.js.
- **Continuous Integration:** Automatically execute validation during the pipeline.
- **Automated Build:** Prepare application files for deployment.
- **Continuous Deployment:** Publish the application through GitLab Pages.
- **Collaborative Development:** Support contributions through Git branches, Forks and Merge Requests.

## Tech Stack

| Technology | Role |
|---|---|
| HTML5 | Application structure |
| CSS3 | Interface and styling |
| JavaScript | Dynamic application logic |
| JSON | CV profile data |
| Node.js | Automated validation |
| Git | Version control |
| GitLab CI/CD | Pipeline automation |
| GitHub | Repository hosting and collaboration |
| GitLab Pages | Application deployment |

---

## CI/CD Pipeline

CVHub integrates a GitLab CI/CD pipeline to automate the software delivery process.

The pipeline is organized into three stages:

### 1. Test — Automated Validation

The test stage verifies the consistency of CV data.

- Checks JSON file validity.
- Verifies required fields.
- Executes the validation script.

Command:

```bash
npm test
```

### 2. Build — Application Preparation

The build stage prepares the application for deployment.

It collects the required application files, including:

- `index.html`
- `style.css`
- `app.js`
- CV JSON files

The generated files are organized in the deployment directory and uploaded as pipeline artifacts.

### 3. Deploy — Continuous Deployment

The deployment stage publishes the application using GitLab Pages.

Once the pipeline succeeds, the application becomes accessible through its GitLab Pages URL.

### Pipeline Workflow

```text
       Developer pushes code
                |
                v
        GitLab Repository
                |
                v
          CI/CD Pipeline
                |
        +-------+-------+
        |       |       |
        v       v       v
       TEST    BUILD   DEPLOY
        |       |       |
        v       v       v
     Validate Prepare  Publish
       CVs    files    website
        |       |       |
        +-------+-------+
                |
                v
        GitLab Pages
```

Pipeline configuration:

```text
.gitlab-ci.yml
```

---

## Collaborative Development Workflow

CVHub follows a collaborative Git workflow that allows developers to contribute without directly modifying the main branch.

The workflow is based on Forks, feature branches and Merge Requests.

### 1. Fork the Repository

Create your own copy of the original repository using the Fork feature on GitHub or GitLab.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/cvhub.git
cd cvhub
```

### 3. Create a Feature Branch

Create a separate branch for your contribution.

```bash
git checkout -b feature/add-new-profile
```

### 4. Make Changes and Commit

After modifying the application or adding a new CV:

```bash
git add .
git commit -m "Add new professional profile"
```

### 5. Push Your Branch

```bash
git push origin feature/add-new-profile
```

### 6. Create a Merge Request / Pull Request

Open a contribution request from your branch to the original repository's `main` branch.

- **GitLab:** Create a Merge Request (MR).
- **GitHub:** Create a Pull Request (PR).

The proposed changes can then be reviewed before being merged.

### Collaboration Workflow

```text
       Original Repository
                |
                v
              FORK
                |
                v
          Developer Fork
                |
                v
             CLONE
                |
                v
        Create Feature Branch
                |
                v
          Make Changes
                |
                v
          Commit & Push
                |
                v
       Merge Request / PR
                |
                v
          Code Review
                |
                v
             MERGE
                |
                v
         Main Repository
                |
                v
          CI/CD Pipeline
                |
                v
            Deployment
```

---

## Project Structure

```text
CVHub/
│
├── .gitlab-ci.yml       # CI/CD pipeline configuration
├── index.html           # Main application page
├── style.css            # Application styling
├── app.js               # Dynamic CV rendering
├── validate.js          # CV data validation
├── package.json         # Node.js configuration
├── README.md            # Project documentation
├── cvhub-overview.png   # Architecture diagram
│
└── cvs/
    ├── list.json        # List of CV profiles
    ├── template.json    # CV data template
    └── ...              # Individual CV profiles
```

## Getting Started

### Prerequisites

- Git
- Node.js
- npm
- A modern web browser

### Installation

Clone the repository:

```bash
git clone https://github.com/Siamsell/cvhub.git
```

Navigate to the project:

```bash
cd cvhub
```

Install dependencies:

```bash
npm install
```

Open `index.html` in your browser or use VS Code Live Server.

### Run Validation

```bash
npm test
```

This executes the validation script:

```bash
node validate.js
```

---

## Future Improvements

- Advanced CV search and filtering.
- Profile editing interface.
- PDF CV export.
- Authentication and user management.
- More automated tests.
- Enhanced CI/CD monitoring.

## Repositories

The project is maintained on both platforms:

- **GitHub:** https://github.com/Siamsell/cvhub
- **GitLab:** https://gitlab.com/siham-sellami/cvhub


---

