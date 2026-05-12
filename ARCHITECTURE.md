# Architecture

## Overview
AI Spend Audit is a lightweight SaaS-style web application built using Next.js App Router architecture. The application helps users analyze AI subscription spending and identify opportunities to reduce unnecessary costs.

## Frontend Stack
- Next.js 16
- TypeScript
- Tailwind CSS

## Application Structure

### Landing Page (`/`)
The landing page introduces the product and provides a CTA button that routes users to the audit flow.

### Audit Page (`/audit`)
Users enter:
- AI tools used
- Current subscription plan
- Monthly spending
- Team size
- Primary use case

### Results Page (`/results`)
Displays:
- Estimated monthly savings
- Estimated yearly savings
- AI-generated recommendations

## Styling
Tailwind CSS is used for:
- Responsive layouts
- Dark mode UI
- Modern SaaS styling
- Mobile-friendly design

## Deployment
- GitHub for version control
- Vercel for deployment and hosting

## Future Improvements
- Real AI recommendation engine
- Database integration
- User authentication
- Dashboard analytics
- PDF report export