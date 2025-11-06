# Code Lemon Tech - MERN Stack Application

A full-stack MERN (MongoDB, Express, React, Node.js) web application inspired by intglobal.com, featuring a tag-aware navbar search, product catalog, and comprehensive service pages.

## Features

- **Tag-aware Search**: Navbar search with tag dropdown and text suggestions
- **Product Catalog**: Filterable product list with tag and search support
- **Product Details**: Full product information with related items
- **Contact Form**: Email-integrated contact submission
- **Responsive Design**: Mobile-first, accessible UI
- **Rate Limiting**: Protected API endpoints
- **SEO Friendly**: Proper meta tags and semantic HTML

## Technology Stack

### Frontend
- React 18 with Vite
- React Router v6
- Axios for API calls
- Plain CSS (per-component styles)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Nodemailer (optional)
- Express Validator
- Helmet (security)
- Express Rate Limit

## Prerequisites

- Node.js 16+ and npm
- MongoDB (local or Atlas)
- (Optional) SMTP server for email

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repo-url> codelemon
cd codelemon
```

### 2. Server Setup

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and other settings
npm install
npm run dev
```

Server will run on `http://localhost:5000`

### 3. Client Setup

```bash
cd ../client
npm install
npm run dev
```

Client will run on `http://localhost:3000`

### 4. Database Setup

Ensure MongoDB is running. The app will automatically create collections on first use.

#### Seed Sample Data (Optional)

Create a seed script or use MongoDB Compass to insert sample products:

```javascript
// Example product document
{
  "name": "School Management System",
  "slug": "school-management-system",
  "shortDescription": "Comprehensive platform for managing school operations",
  "description": "Full description here...",
  "tags": ["school", "education", "enterprise"],
  "images": ["https://example.com/image.jpg"],
  "price": 50000,
  "meta": {
    "client": "ABC School District",
    "resultKPI": "50% reduction in administrative time",
    "date": "2024-01-15"
  }
}
```

## Development Commands

### Server
```bash
cd server
npm run dev        # Start with nodemon
npm start          # Start production server
```

### Client
```bash
cd client
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Production Build

### Build Frontend
```bash
cd client
npm run build
```

The `dist` folder contains the production-ready static files.

### Deploy Options

- **Frontend**: Deploy `client/dist` to Vercel, Netlify, or similar
- **Backend**: Deploy `server` to Render, AWS, GCP, or similar
- **Database**: Use MongoDB Atlas for cloud database

### Environment Variables

Set production environment variables:
- `MONGO_URI`: MongoDB connection string
- `CLIENT_URL`: Frontend URL for CORS
- `SMTP_*`: Email configuration (optional)

## API Endpoints

### Products
- `GET /api/products/tags` - Get all unique tags
- `GET /api/products/suggest?q=<term>` - Get search suggestions (rate limited)
- `GET /api/products?tag=<tag>&search=<term>&page=<page>&limit=<limit>` - Get products
- `GET /api/products/:slug` - Get product by slug

### Contact
- `POST /api/contact` - Submit contact form (rate limited, validated)

### Health
- `GET /api/health` - Server health check

## Project Structure

```
codelemon/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── styles/      # Global styles
│   │   └── utils/       # Utility functions
│   └── public/
├── server/              # Express backend
│   ├── config/          # Database config
│   ├── controllers/     # Route controllers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   └── middleware/      # Custom middleware
└── README.md
```

## Key Features Implementation

### Navbar Search
- Tag dropdown populated from `/api/products/tags`
- Debounced suggestions from `/api/products/suggest`
- Keyboard navigation (Arrow keys, Enter, Esc)
- Accessible with ARIA attributes

### Product Filtering
- Tag filtering: `/products?tag=school`
- Search: `/products?search=management`
- Combined: Both filters work together
- Tagged products prioritized when tag filter used

### Accessibility
- ARIA labels and roles
- Keyboard navigation
- Focus indicators
- Semantic HTML
- Alt text for images

## Notes

- **No Authentication**: This app does not include authentication or admin panel
- **Product Management**: Manage products directly via MongoDB or use a separate admin tool
- **Rate Limiting**: Search suggestions limited to 20/min, contact form to 5/15min
- **Caching**: Tags endpoint cached in-memory for 5 minutes

## Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running
- Check `MONGO_URI` in `.env`
- Ensure network access if using Atlas

### CORS Errors
- Set `CLIENT_URL` in server `.env`
- Ensure frontend URL matches exactly

### Email Not Sending
- Verify SMTP credentials in `.env`
- Check firewall/network settings
- Contact form still saves to database even if email fails

## License

© 2024 Code Lemon Tech. All rights reserved.

