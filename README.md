# 🚀 Alok Kumar — MERN Portfolio

A production-ready, fully dynamic personal portfolio with Admin CMS.
**Live URL:** Deploy to Vercel (frontend) + Render (backend)

---

## 📁 Project Structure

```
alok-portfolio/
├── backend/
│   ├── config/
│   │   ├── db.js               ← MongoDB connection
│   │   └── cloudinary.js       ← Cloudinary + Multer setup
│   ├── controllers/
│   │   ├── authController.js   ← Login, getMe, updatePassword
│   │   ├── projectController.js
│   │   ├── skillController.js
│   │   ├── experienceController.js
│   │   ├── certificateController.js
│   │   └── contactController.js
│   ├── middleware/
│   │   ├── authMiddleware.js   ← JWT protect middleware
│   │   └── errorMiddleware.js  ← Global error handler
│   ├── models/
│   │   ├── User.js             ← Admin user schema
│   │   ├── Project.js
│   │   ├── Skill.js
│   │   ├── Experience.js
│   │   └── Certificate.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── skillRoutes.js
│   │   ├── experienceRoutes.js
│   │   ├── certificateRoutes.js
│   │   └── contactRoutes.js
│   ├── utils/
│   │   └── seeder.js           ← Seed initial data + admin user
│   ├── server.js               ← Express entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   ├── index.html
    │   └── alok.png            ← ⚠️ Put YOUR photo here
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Navbar.js
    │   │   │   ├── Footer.js
    │   │   │   ├── AdminLayout.js
    │   │   │   └── ProtectedRoute.js
    │   │   ├── sections/
    │   │   │   ├── HeroSection.js
    │   │   │   ├── AboutSection.js
    │   │   │   ├── SkillsSection.js
    │   │   │   ├── ProjectsSection.js
    │   │   │   ├── ExperienceSection.js
    │   │   │   ├── CertificatesSection.js
    │   │   │   └── ContactSection.js
    │   │   └── ui/
    │   │       ├── Modal.js
    │   │       └── ConfirmDialog.js
    │   ├── context/
    │   │   └── AuthContext.js  ← JWT auth state
    │   ├── hooks/
    │   │   └── useFetch.js     ← Generic data fetching hook
    │   ├── pages/
    │   │   ├── HomePage.js
    │   │   └── admin/
    │   │       ├── AdminLogin.js
    │   │       ├── AdminDashboard.js
    │   │       ├── AdminProjects.js
    │   │       ├── AdminSkills.js
    │   │       ├── AdminExperience.js
    │   │       └── AdminCertificates.js
    │   ├── services/
    │   │   └── api.js          ← All Axios API calls
    │   ├── App.js              ← Routes setup
    │   ├── index.js
    │   └── index.css           ← Global styles + CSS variables
    ├── vercel.json
    └── package.json
```

---

## ⚡ Quick Setup (Step by Step)

### Step 1 — Prerequisites
```bash
node --version   # v18+ required
npm --version    # v9+
```

### Step 2 — Clone & Install
```bash
cd alok-portfolio

# Install root (concurrent dev runner)
npm install

# Install backend
cd backend && npm install

# Install frontend
cd ../frontend && npm install
```

### Step 3 — Environment Variables

Create `backend/.env` (copy from `.env.example`):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASS@cluster.mongodb.net/portfolio
JWT_SECRET=your_very_secret_jwt_key_min_32_chars_long
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
CLIENT_URL=http://localhost:3000
EMAIL_USER=eralokhack@gmail.com
EMAIL_PASS=your_gmail_app_password
```

Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4 — MongoDB Atlas Setup
1. Go to https://cloud.mongodb.com
2. Create free cluster → Connect → Get connection string
3. Replace `MONGO_URI` in `.env`

### Step 5 — Cloudinary Setup
1. Go to https://cloudinary.com (free tier)
2. Dashboard → copy Cloud name, API Key, API Secret

### Step 6 — Add Your Photo
```bash
# Copy your photo to:
frontend/public/alok.png
```

### Step 7 — Seed Initial Data
```bash
cd backend
node utils/seeder.js
# ✅ Creates admin + sample projects/skills/experience
# Admin: eralokhack@gmail.com / Admin@1234
```

### Step 8 — Run Development
```bash
# From root folder — runs both servers simultaneously
npm run dev

# OR separately:
npm run dev:backend   # http://localhost:5000
npm run dev:frontend  # http://localhost:3000
```

---

## 🌐 API Reference

| Method | Endpoint               | Auth   | Description            |
|--------|------------------------|--------|------------------------|
| POST   | /api/auth/login        | Public | Admin login            |
| GET    | /api/auth/me           | Admin  | Get current user       |
| PUT    | /api/auth/password     | Admin  | Update password        |
| GET    | /api/projects          | Public | Get all projects       |
| POST   | /api/projects          | Admin  | Create project         |
| PUT    | /api/projects/:id      | Admin  | Update project         |
| DELETE | /api/projects/:id      | Admin  | Delete project         |
| GET    | /api/skills            | Public | Get skills (grouped)   |
| POST   | /api/skills            | Admin  | Add skill              |
| PUT    | /api/skills/:id        | Admin  | Update skill           |
| DELETE | /api/skills/:id        | Admin  | Delete skill           |
| GET    | /api/experience        | Public | Get experience list    |
| POST   | /api/experience        | Admin  | Add experience entry   |
| GET    | /api/certificates      | Public | Get certificates       |
| POST   | /api/certificates      | Admin  | Add certificate        |
| POST   | /api/contact           | Public | Send contact message   |

---

## 🚀 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build

# In Vercel dashboard:
# 1. Import GitHub repo
# 2. Framework: Create React App
# 3. Root directory: frontend
# 4. Add env var: REACT_APP_API_URL = https://your-backend.onrender.com/api
```

### Backend → Render
```bash
# 1. Push code to GitHub
# 2. Render → New Web Service
# 3. Connect GitHub repo
# 4. Root directory: backend
# 5. Build: npm install
# 6. Start: npm start
# 7. Add all .env variables in Render dashboard
```

### Database → MongoDB Atlas
- Free M0 tier is sufficient for portfolio use

---

## 🔐 Admin Dashboard
- URL: `https://yoursite.com/admin/login`
- Default credentials after seeding:
  - Email: `eralokhack@gmail.com`
  - Password: `Admin@1234`
- **Change password immediately after first login!**

---

## 🎨 Customization

### Update personal info
Edit these files:
- `frontend/src/components/sections/HeroSection.js` — name, tagline
- `frontend/src/components/sections/AboutSection.js` — bio, tech stack
- `frontend/src/components/sections/ContactSection.js` — contact links
- `frontend/src/components/layout/Footer.js` — footer text

### Update theme colors
Edit CSS variables in `frontend/src/index.css`:
```css
:root {
  --accent: #3b82f6;   /* Primary blue */
  --accent2: #06b6d4;  /* Cyan */
  --accent3: #8b5cf6;  /* Purple */
}
```

---

Built with ❤️ using React · Node.js · Express · MongoDB · JWT · Cloudinary
