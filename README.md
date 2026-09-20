
# e-Prihatin

An interface prototype for managing UTHM welfare donations. The project brings together donor journeys, welfare fund catalogues, salary deductions, and role-based dashboards in a single React application.

> **Project status:** front-end prototype. All records contain synthetic data. Authentication, payments, form submissions, document downloads, and server-side access control are not connected to a production backend.

## Key features

- Welfare fund catalogues grouped by PTj.
- Donation journeys, payment simulation, receipts, and donation history.
- Salary deduction applications and approval workflows.
- Dedicated dashboards for PHEP, Pusat Islam, Wakaf & Endowmen, Yayasan, Pusat Kesihatan, Faculties, the Bursar's Office, and TNC HEPA.
- UI demonstrations for reporting, statistics, printing, and user management.
- Responsive design with animations that respect `prefers-reduced-motion`.

## Technology

| Area | Technology |
| --- | --- |
| UI | React 18, TypeScript |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4, custom CSS |
| Charts | Recharts |
| Build | Vite 6 |

## Run the project

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/farisjamal/Eprihatin-main.git
cd Eprihatin-main
npm ci
npm run dev
```

Open the address shown by Vite, typically `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## Demo access

The `/login` page provides a demo-account selector for every role. Select the required account or use the demo email address shown on the page. The demo password is `demo`.

| Role | Demonstrated scope |
| --- | --- |
| PHEP | Standard modules, user management, and system settings |
| PTj | PTj-specific products, donations, reports, and printing |
| Wakaf | Standard modules and payment management |
| Bursar's Office | Salary deduction applications and approvals |
| TNC HEPA | Read-only dashboards, reports, and statistics |

This access is a browser-side simulation using `sessionStorage`. It is not a security mechanism and must not be used with real data.

## Repository structure

```text
.
├── docs/                 # Documentation index and design specifications
├── guidelines/           # Original project guidelines
├── public/               # Static assets
├── scripts/              # Repository safety checks
├── src/
│   ├── app/
│   │   ├── components/   # Layouts and shared components
│   │   ├── context/      # Demo authentication state
│   │   ├── data/         # Synthetic data
│   │   └── pages/        # Public and administrative pages
│   └── styles/           # Global styles and theme
├── SECURITY.md           # Security reporting policy
└── package.json
```

Detailed material is available through the [documentation index](docs/README.md).

## Security and privacy

- Never commit `.env` files, private keys, certificates, credentials, or tokens.
- `npm run check:repo` checks for forbidden files and high-confidence secret patterns.
- All identities, employee numbers, identification numbers, telephone numbers, and email addresses in demo data use synthetic values.
- Before production use, implement server-side authentication and authorization, input validation, encrypted storage, audit logging, and an approved payment-gateway integration.

See [SECURITY.md](SECURITY.md) to report a security issue.

## Quality checks

```bash
npm run check
```

This command runs the repository safety check and the production build. GitHub Actions runs the same checks for every push and pull request.

## Attribution

Third-party components and assets are described in [ATTRIBUTIONS.md](ATTRIBUTIONS.md). This repository does not provide an open-source licence; permission is required before copying or redistributing the code outside the project.
