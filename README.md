# Cubicles Services

A full-stack content-managed business website for Cubicles Services, focused on cloud migration, DevOps engineering, application modernization, managed IT services, technologies, blogs, case studies, careers, and customer enquiries.

The project includes:

- A public React website
- A protected admin CMS
- A FastAPI backend
- A MySQL database
- Dynamic page settings
- CRUD management for business content
- Contact and career application workflows

## Features

### Public Website

- Homepage
- About page
- Services listing and detail pages
- Technologies listing and detail pages
- Case studies listing and detail pages
- Blogs listing and detail pages
- Careers and job openings
- Contact form
- Dynamic navigation and footer
- SEO metadata
- Responsive mobile navigation

### Admin Portal

- Secure admin login
- Dashboard
- Homepage content management
- About page management
- About statistics and values
- Navigation management
- Footer link management
- Site settings
- Media library
- Homepage FAQs
- Testimonials
- Benefits
- Industries
- Statistics
- Contact page settings
- Contact request management
- Blog page settings and blog CRUD
- Case studies page settings and case-study CRUD
- Services page settings and service CRUD
- Technologies page settings and technology CRUD
- Careers page settings
- Job openings
- Career application management

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Base UI
- Lucide React
- React Hook Form
- Zod
- Axios
- Sonner
- React Helmet Async
- Framer Motion

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- Alembic
- JWT authentication
- MySQL
- PyMySQL

### Infrastructure

- Docker
- Docker Compose
- MySQL container
- Vite production build

## Project Structure

```text
new-project/
├── backend/
│   ├── alembic/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── schemas/
│   │   ├── scripts/
│   │   └── services/
│   ├── uploads/
│   ├── .env.example
│   ├── alembic.ini
│   ├── docker-compose.yaml
│   └── requirements.txt
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
