const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// Load env vars
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

// ── Routes ──────────────────────────────────────────────────
app.use('/api/auth',        require('./routes/authRoutes'));
app.use('/api/projects',    require('./routes/projectRoutes'));
app.use('/api/skills',      require('./routes/skillRoutes'));
app.use('/api/experience',  require('./routes/experienceRoutes'));
app.use('/api/certificates',require('./routes/certificateRoutes'));
app.use('/api/contact',     require('./routes/contactRoutes'));

// Health check
app.get('/', (req, res) => res.json({ message: 'Portfolio API running ✅' }));

// ── Error Handling ──────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
