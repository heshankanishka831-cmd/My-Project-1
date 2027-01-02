# Heshan Menikge — Personal Developer Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![QRCode.js](https://img.shields.io/badge/QRCode.js-000000?style=for-the-badge)

## 1. Project Overview
A modern, responsive, dark-themed personal developer portfolio and interactive CV website for **Heshan Kanishka Menikge**, an Information Technology Undergraduate at SLIIT.

## 2. Project Description
This static web application showcases full-stack, backend, mobile, and AI/ML projects, technical skills, academic background, certifications, and contact channels. It includes an animated welcome entry screen, a printable HTML CV (`cv.html`), downloadable PDF CV, and a dynamically generated QR code pointing to the live portfolio.

## 3. Main Objectives
- Present software engineering projects, technical skills, and academic credentials in a clean, recruiter-friendly layout.
- Provide instant access to a downloadable PDF CV and a printable HTML CV.
- Offer a responsive, accessible experience across desktop, tablet, and mobile devices.

## 4. Key Features
- **Welcome Entry Screen:** Animated intro overlay with smooth transition into the main portfolio.
- **Responsive Navigation:** Translucent desktop navbar and mobile slide-out sidebar menu.
- **About & Skills:** Categorized technical skills and background overview.
- **Projects Showcase:** Detailed cards for full-stack, backend, mobile, and ML projects with repository links.
- **Education & Certifications:** Academic timeline and professional certifications.
- **Interactive CV & PDF Download:** Dedicated `cv.html` page and direct PDF download (`public/M H V H K MENIKGE.pdf`).
- **QR Code Integration:** Client-side QR code generation via `QRCode.js`.
- **Contact Section:** Contact form integration and social media links.

## 5. Technologies Used
| Category | Technology |
|---|---|
| Markup | HTML5 (Semantic HTML, ARIA labels, Open Graph & SEO meta tags) |
| Styling | CSS3 (Grid, Flexbox, Custom Properties, Responsive Media Queries) |
| Scripting | Vanilla JavaScript |
| Libraries | FontAwesome Icons, QRCode.js |

## 6. System Architecture
```
Browser (Client)
 ├── index.html (Main Portfolio SPA-style sections)
 ├── cv.html (Printable CV view)
 ├── style.css (Responsive dark theme & animations)
 └── External CDNs (FontAwesome, QRCode.js)
```

## 7. Project Folder Structure
```text
developer-portfolio-cv/
├── Images/                  # Profile and project image assets
├── pdf/                     # Printable/downloadable CV PDF
├── public/
│   ├── images/              # Publicly served profile cover & photos
│   └── M H V H K MENIKGE.pdf
├── tests/
│   └── verify-portfolio.mjs # Automated portfolio verification tests
├── cv.html                  # Printable CV page
├── index.html               # Main portfolio page
├── package.json             # Test script configuration
├── style.css                # Complete stylesheet
└── README.md                # Project documentation
```

## 8. Installation Instructions
```bash
git clone https://github.com/heshankanishka831-cmd/developer-portfolio-cv.git
cd developer-portfolio-cv
```

## 9. Configuration and Environment Setup
No environment variables or backend configuration are required. Ensure an internet connection is available if loading FontAwesome and QRCode.js from their CDNs.

## 10. Database Setup
Not applicable (static frontend application).

## 11. How to Run the Project
Open `index.html` directly in any modern web browser, or serve the folder with a local static server:
```bash
npx serve .
```

## 12. API Documentation
Not applicable (static frontend application).

## 13. Screenshots / Demo Section
- **Live Portfolio URL:** https://my-project-01-three.vercel.app/
- Profile assets are included in `public/images/` and `Images/`.

## 14. Testing Information
Run the automated verification test suite (Node.js 20+):
```bash
npm test
```
The test suite checks HTML structure, renamed GitHub repository links, `rel="noopener noreferrer"` attributes on `target="_blank"` links, contact form error handling, and local asset integrity.

## 15. Future Improvements
- Add light/dark theme toggle.
- Add end-to-end browser viewport and modal accessibility tests.
- Integrate a dedicated backend or serverless function for contact form submissions.

## 16. Author Information
- **Name:** Heshan Kanishka Menikge
- **GitHub:** [heshankanishka831-cmd](https://github.com/heshankanishka831-cmd)

## 17. GitHub Repository Link
https://github.com/heshankanishka831-cmd/developer-portfolio-cv
