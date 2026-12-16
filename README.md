<div align="center">

<img src="./favicon-g.png" width="68" alt="Gowsik portfolio logo" />

# Gowsik P — Developer Portfolio

**Engineering with purpose.**

Oracle APEX Developer · Full-stack Developer · Cloud & DevOps Enthusiast

[**Live on Vercel**](https://gowsik-website.vercel.app/) &nbsp; · &nbsp; [**Live on Zoho Catalyst**](https://gowsik-portfolio-zcpevyqh.onslate.in/) &nbsp; · &nbsp; [**LinkedIn**](https://linkedin.com/in/gowsik-babu-813240292)

[![CI/CD](https://github.com/450gowsik/Shana-sites/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/450gowsik/Shana-sites/actions/workflows/ci-cd.yml)
![HTML](https://img.shields.io/badge/HTML5-Frontend-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Interactive-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

<a href="https://gowsik-website.vercel.app/">
  <img src="./developer-sculpture.webp" width="440" alt="Original copper, ceramic and glass 3D artwork featured in the portfolio" />
</a>

*Original 3D-inspired artwork from the portfolio's hero section.*

</div>

---

## About

Shana-sites is my personal developer portfolio, built to showcase enterprise application development, full-stack engineering, cloud infrastructure, research and client work.

I'm an Oracle APEX developer at Kovaion Consulting and a B.Tech Information Technology student at Sri Shakthi Institute of Engineering and Technology, Coimbatore. I enjoy building practical software that brings together clean interfaces, reliable databases and thoughtful cloud architecture.

## Portfolio highlights

- **Immersive visual design:** warm copper and ivory palette, original 3D-inspired illustrations, depth effects and scroll-driven motion.
- **Responsive experience:** layouts designed for desktops, tablets and mobile devices, with motion controls and reduced-motion support.
- **Interactive project archive:** searchable projects, technology filters and selected case studies.
- **Client work and achievements:** dedicated sections for freelance projects, internships, certifications, research and hackathons.
- **Direct enquiries:** subject selection, email submissions and WhatsApp contact with a prefilled message.
- **Multi-platform hosting:** the same portfolio is deployed on Vercel and Zoho Catalyst Slate.

## Selected projects

| Project | Focus | Technologies | Explore |
| :--- | :--- | :--- | :--- |
| **Kovaion Finance** | Enterprise financial workflows, multi-currency accounting and reporting | Oracle APEX, SQL, PL/SQL | [Repository](https://github.com/450gowsik/Kovaion_finance) |
| **DayCraft** | A bilingual employment platform connecting workers and employers | React, Node.js, Express, MongoDB, AWS | [Repository](https://github.com/450gowsik/Daycraft) |
| **SENTINEL** | Crowd intelligence and safety through computer vision | Python, YOLOv8, DeepSORT, optical flow | [Portfolio case study](https://gowsik-website.vercel.app/#projects) |
| **Soundariya Parlour** | Responsive client website for a beauty business | HTML, CSS, JavaScript | [Live site](https://soundariya-parlour.vercel.app/) · [Repository](https://github.com/450gowsik/soundariya-parlour) |
| **Student Management System** | Academic records, attendance and grading workflows | Python, Flask, SQL, Jinja2 | [Repository](https://github.com/450gowsik/student_management_system_siet) |

Explore the [full project archive](https://gowsik-website.vercel.app/#projects) for additional cloud, automation and web engineering projects.

## Recognition

- **YUKTA 2026 Hackathon:** Top 17 finalist teams out of 410+ teams with Team Hack Horizon's SENTINEL project.
- **Research publication:** *DAY CRAFT – A MERN Based Platform for Connecting Laborers with Work Opportunities*, IRJMETS, Vol. 7, Issue 11 (November 2025).
- **Certifications and training:** AWS Essentials, Python Programming, Node.js REST APIs and advanced SQL.

## Technical architecture

The current portfolio is a static, framework-independent web experience built with HTML, CSS and vanilla JavaScript. No frontend build is required for the Vercel deployment.

```mermaid
flowchart LR
    A["GitHub · Shana-sites / main"] --> B["GitHub Actions / Vercel"]
    A --> C["Zoho Catalyst Slate"]
    B --> D["Vercel portfolio"]
    C --> E["Catalyst portfolio"]
    D --> F["FormSubmit"]
    E --> F
    F --> G["Gowsik's Gmail"]
    D --> H["WhatsApp"]
    E --> H
```

| Layer | Implementation |
| :--- | :--- |
| Interface | Semantic HTML5, CSS Grid and Flexbox |
| Motion | CSS animations, perspective transforms, JavaScript interactions |
| User experience | Responsive layouts, keyboard navigation and accessible motion controls |
| Contact | FormSubmit with a same-site confirmation callback; WhatsApp click-to-chat |
| Hosting | Vercel static hosting and Zoho Catalyst Slate |
| Delivery | GitHub, GitHub Actions and Catalyst's Git integration |

## Project structure

```text
Shana-sites/
├── index.html                 # Portfolio content and layout
├── styles.css                 # Base styles
├── atelier.css                # Visual design and layout
├── dimension.css              # Depth and dimensional styling
├── mobile.css                 # Responsive adjustments
├── identity.css               # Brand identity
├── work-additions.css         # Additional project styling
├── app.js                     # Projects, filters and enquiry handling
├── motion.js                  # Motion and interaction controls
├── atelier.js                 # Visual interaction logic
├── dimension.js               # Section-level dimensional effects
├── developer-sculpture.webp   # Hero illustration
├── dim-*.webp                 # Section artwork
├── favicon-g.png              # Portfolio logo
├── contact-receipt.html       # Email submission confirmation
├── contact-thanks.html        # Thank-you page
├── api/                       # Existing optional serverless contact backend
├── .github/workflows/ci-cd.yml
├── vercel.json                # Static deployment configuration
└── README.md
```

## Run locally

Clone the repository and serve the static files locally:

```bash
git clone https://github.com/450gowsik/Shana-sites.git
cd Shana-sites
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

This is a local UI preview. End-to-end FormSubmit confirmation should be tested on an activated HTTPS deployment because local routing and domain verification may differ.

For JavaScript syntax checks with Node.js:

```bash
node --check app.js
node --check motion.js
node --check atelier.js
node --check dimension.js
```

## Deployment

| Platform | Public URL | Configuration |
| :--- | :--- | :--- |
| Vercel | [gowsik-website.vercel.app](https://gowsik-website.vercel.app/) | Root directory, static output and clean URLs |
| Zoho Catalyst Slate | [gowsik-portfolio-zcpevyqh.onslate.in](https://gowsik-portfolio-zcpevyqh.onslate.in/) | Frontend assets copied to `dist/`; Git-connected deployment |

### Vercel

The existing `vercel.json` serves the repository's root as static output. The [CI/CD workflow](./.github/workflows/ci-cd.yml) runs on pushes to `main` or manual dispatch, installs dependencies, checks the legacy JavaScript scripts and deploys when Vercel credentials are available.

### Zoho Catalyst Slate

The Slate app is connected to the `main` branch. It uses the following static build settings to package frontend assets without publishing the legacy backend or dependency directories:

| Setting | Value |
| :--- | :--- |
| Node runtime | 22 |
| Root path | `./` |
| Build path | `dist` |

**Install command**

```bash
mkdir -p dist && cp *.html app.js atelier.js *ion.js *.css *.png *.webp *.svg dist/
```

**Build command**

```bash
sed -i 's|/contact-receipt?|/contact-receipt.html?|' dist/app.js
```

The build command adapts the contact-confirmation URL to Slate's static file routing without changing the Vercel source. Auto Deploy is currently disabled; use **Sync Now** in Slate after updating the GitHub source.

## Contact and backend configuration

The current public contact form submits directly through FormSubmit to the portfolio owner's Gmail, with WhatsApp available as a separate contact channel. A successful submission redirects to a same-origin receipt page inside a hidden frame so that visitors can remain on the portfolio.

FormSubmit may require one-time email activation for a new hosted domain. Confirm actual email receipt before relying on a new deployment for client enquiries.

<details>
<summary><strong>Existing optional MongoDB / Resend backend and CI/CD configuration</strong></summary>

The repository retains its original Vercel serverless endpoint at `/api/contact` for optional message storage in MongoDB and email notifications through Resend. The current frontend does not depend on it.

See [`.env.example`](./.env.example) for environment variable names.

| Variable | Purpose |
| :--- | :--- |
| `MONGODB_URI` | MongoDB connection string for the optional endpoint |
| `MONGODB_DB` | Database name (optional) |
| `MONGODB_COLLECTION` | Messages collection name (optional) |
| `RESEND_API_KEY` | Optional backend email notification key |
| `CONTACT_EMAIL_TO` | Recipient for backend notifications |
| `VERCEL_TOKEN` | GitHub Actions deployment credential |
| `VERCEL_ORG_ID` | Vercel organization identifier |
| `VERCEL_PROJECT_ID` | Vercel project identifier |

Set private credentials in Vercel environment variables and GitHub Actions secrets, not in version-controlled files. Configure database access with the minimum necessary privileges.

The existing GitHub Actions workflow synchronizes nonempty backend environment values before Vercel deployment. It skips deployment if the required Vercel credentials are unavailable.

</details>

---

## Let's connect

Available for software engineering opportunities, freelance projects and technical collaborations.

- **Email:** [gowsikbabubabu@gmail.com](mailto:gowsikbabubabu@gmail.com)
- **LinkedIn:** [Gowsik P](https://linkedin.com/in/gowsik-babu-813240292)
- **GitHub:** [@450gowsik](https://github.com/450gowsik)
- **WhatsApp:** [Start a conversation](https://wa.me/919025127028)

<div align="center">

Built by **Gowsik P**

[Explore the portfolio](https://gowsik-website.vercel.app/)

</div>
