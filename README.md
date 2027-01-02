# Developer Portfolio & Interactive CV — Heshan Kanishka Menikge

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![QRCode.js](https://img.shields.io/badge/QRCode.js-000000?style=for-the-badge)

A modern, responsive, dark-themed personal developer portfolio and interactive CV website showcasing full-stack, backend, mobile, and AI/ML engineering projects.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Problem Statement & Objectives](#problem-statement--objectives)
- [Main Features](#main-features)
- [Technology Stack](#technology-stack)
- [Software Architecture](#software-architecture)
- [System Workflow](#system-workflow)
- [Project Folder Structure](#project-folder-structure)
- [Installation & Setup](#installation--setup)
- [Environment Configuration](#environment-configuration)
- [Running Locally](#running-locally)
- [Testing](#testing)
- [Screenshots & Assets](#screenshots--assets)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Author & Repository](#author--repository)

---

## Project Overview
This static web application serves as the central software engineering portfolio for **Heshan Kanishka Menikge** (IT Undergraduate at SLIIT). It presents curated project cards, categorized technical skills, academic timeline, certifications, a printable HTML CV (`cv.html`), a downloadable PDF CV, and a dynamically generated QR code.

## Problem Statement & Objectives
- **Problem:** Recruiters and technical reviewers need a fast, structured way to evaluate projects, technical stack, and credentials without digging through scattered links.
- **Objectives:**
  - Deliver a responsive, accessible dark-themed portfolio across desktop, tablet, and mobile viewports.
  - Provide one-click access to both a printable HTML CV and a downloadable PDF CV.
  - Include client-side QR code generation for instant mobile sharing.

## Main Features
- **Welcome Entry Screen:** Animated intro overlay (`#welcome-screen`) with smooth transition into the main portfolio.
- **Responsive Navigation:** Translucent desktop navbar and mobile slide-out sidebar (`#sidemenu`).
- **Skills & Projects Showcase:** Categorized skills and detailed project cards linking to GitHub repositories and live demos.
- **Interactive CV & PDF Download:** Dedicated `cv.html` printable view and direct PDF download (`public/M H V H K MENIKGE.pdf`).
- **QR Code Generator:** Client-side QR code rendering via `QRCode.js` pointing to the live portfolio URL.
- **SEO & Accessibility:** Semantic HTML5, ARIA labels, Open Graph metadata, and responsive CSS Grid/Flexbox layouts.

## Technology Stack
| Layer | Technology |
|---|---|
| Markup | HTML5 (Semantic tags, Open Graph, ARIA) |
| Styling | CSS3 (Grid, Flexbox, Custom Properties, Animations) |
| Scripting | Vanilla JavaScript |
| Libraries (CDN) | FontAwesome Icons, QRCode.js |

## Software Architecture
```mermaid
flowchart TD
    U[Visitor Browser] --> I[index.html - Main Portfolio]
    U --> C[cv.html - Printable CV]
    I --> S[style.css - Theme & Responsive Layout]
    C --> S
    I --> Q[QRCode.js CDN]
    I --> F[FontAwesome CDN]
    I --> P[public/M H V H K MENIKGE.pdf]
```

## System Workflow
```mermaid
flowchart LR
    A[Page Load] --> B[Welcome Entry Overlay]
    B -->|Click Enter Portfolio| C[Main Portfolio Sections]
    C --> D[Browse Projects & Skills]
    C --> E[Scan QR Code]
    C --> F[Download PDF / Open cv.html]
```

## Project Folder Structure
```text
developer-portfolio-cv/
├── Images/                  # Profile and portfolio image assets
├── pdf/                     # CV PDF asset
├── public/
│   ├── images/              # Profile cover and photo assets
│   └── M H V H K MENIKGE.pdf
├── cv.html                  # Printable CV page
├── index.html               # Main portfolio page
├── style.css                # Complete stylesheet
└── README.md                # Project documentation
```

## Installation & Setup
```bash
git clone https://github.com/heshankanishka831-cmd/developer-portfolio-cv.git
cd developer-portfolio-cv
```

## Environment Configuration
No environment variables or backend services are required. An internet connection is only needed to load FontAwesome and QRCode.js from their CDNs.

## Running Locally
Open `index.html` directly in any modern web browser, or serve locally:
```bash
npx serve .
```

## Testing
No automated test suite is configured. Verified manually across desktop and mobile viewports.

## Screenshots & Assets
- **Live Portfolio:** https://my-project-01-three.vercel.app/
- **Profile Assets:** `public/images/profile-cover.png`, `public/images/profile-photo.png`, `Images/image3.png`

## Security Considerations
- External links use `rel="noopener"` to prevent tabnabbing.
- No secrets, API keys, or server-side credentials are stored in the repository.

## Future Improvements
- Add light/dark theme toggle.
- Add client-side project category filtering.
- Update project card repository URLs to match the renamed GitHub repositories.

## Author & Repository
- **Author:** Heshan Kanishka Menikge
- **GitHub:** https://github.com/heshankanishka831-cmd/developer-portfolio-cv
