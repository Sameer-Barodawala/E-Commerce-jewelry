
# Naksh Jewels E-Commerce Module

A full-stack jewelry e-commerce application built with React and Node.js, featuring a modern design with warm jewelry colors and a seasonal events page.

## 🎯 Features

### Frontend
- ✨ Modern React application with Context API state management
- 🎨 Warm jewelry color scheme (gold, bronze, cream)
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🛒 Shopping cart with quantity management
- 💎 Product slider with auto-scroll
- 🎉 Seasonal events page (currently Valentine's themed)
- ₹ Indian Rupee currency formatting
- 🚫 No UI libraries - custom CSS only

### Backend
- 🚀 RESTful API with Express.js
- ✅ Input validation middleware
- 🔒 Comprehensive error handling
- 💾 In-memory database (or MongoDB option)
- 🔐 Environment variable configuration
- 📊 CORS enabled for cross-origin requests

### DevOps
- 🐳 Docker support with multi-stage builds
- 📦 Docker Compose for easy deployment
- 🔄 Hot reload in development
- 🌐 Nginx for production frontend serving

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Axios
- Custom CSS

**Backend:**
- Node.js
- Express
- Mongoose (optional)
- Express Validator
- CORS, Helmet, Morgan

**DevOps:**
- Docker
- Docker Compose
- Nginx

## 📁 Project Structure

```
naksh-jewels-ecommerce/
├── backend/              # Node.js backend
│   ├── src/
│   │   ├── config/       # Configuration files
│   │   ├── controllers/  # Request handlers
│   │   ├── middlewares/  # Custom middleware
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Utility functions
│   │   └── data/         # Sample data
│   ├── server.js         # Entry point
│   ├── Dockerfile
│   └── package.json
│
├── frontend/             # React frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/       # Styles and images
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── utils/        # Helper functions
│   │   ├── App.jsx       # Main app
│   │   └── index.js      # Entry point
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Docker Desktop (for containerized deployment)

### Local Development

#### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set USE_IN_MEMORY=true
npm run dev
```
Backend will run on http://localhost:5000

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend will run on http://localhost:3000

### Docker Deployment

#### 1. Build and Run
```bash
# From project root
docker-compose build
docker-compose up
```

#### 2. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

#### 3. Stop Application
```bash
docker-compose down
```

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:productId` - Update item quantity
- `DELETE /api/cart/:productId` - Remove item
- `DELETE /api/cart` - Clear cart

### Utility
- `GET /api/health` - Health check

## 🎨 Design Features

### Color Scheme
- **Home Page:** Warm gold (#d4af37), bronze (#b8860b), cream (#faf8f3)
- **Events Page:** Valentine's pink (#ff1744), red accents
- **Navbar:** Professional dark with gold highlights

### Pages
1. **Home** - New arrivals, product slider, features, categories
2. **Products** - Full product catalog with filters
3. **Events** - Seasonal offers (Valentine's, Diwali, etc.)
4. **Cart** - Shopping cart with management

## 🔧 Configuration

### Backend Environment Variables
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/naksh_jewels
USE_IN_MEMORY=true
CLIENT_URL=http://localhost:3000
```

### Frontend Environment Variables
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🧪 Testing

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

### API Testing
Use Postman or cURL:
```bash
# Get products
curl http://localhost:5000/api/products

# Add to cart
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"prod_001","quantity":2}'
```

## 📱 Responsive Breakpoints
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🎯 Assignment Requirements

### ✅ Part A: Frontend
- React with functional components
- Product listing from API
- Cart with quantity update/remove
- State management (Context API)
- Responsive design
- No UI libraries
- Clean folder structure

### ✅ Part B: Backend
- GET /products API
- POST /cart API
- Validation middleware
- Error handling
- In-memory/MongoDB database
- Environment variables

### ✅ Part C: Docker
- Dockerfile for frontend
- Dockerfile for backend
- docker-compose.yml
- Runs with: `docker-compose up`

## 📝 Git Workflow

### Initial Commit
```bash
git init
git add .
git commit -m "Initial commit: Naksh Jewels e-commerce module"
```


```

## 🚢 Deployment

### Production Considerations
1. Update API URLs in `.env.production`
2. Configure MongoDB instead of in-memory
3. Add SSL certificates
4. Set up CI/CD pipeline
5. Configure domain and DNS
6. Enable HTTPS

## 📚 Documentation

- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)
- [Docker Setup Guide](docs/DOCKER-SETUP-GUIDE.md)

## 🐛 Troubleshooting

**Backend port in use:**
```bash
# Change PORT in .env file
```

**Frontend build fails:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Docker issues:**
```bash
docker-compose down
docker system prune -a
docker-compose build --no-cache
```

