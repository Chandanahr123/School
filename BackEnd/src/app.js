import express from 'express';
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "../config/db.js";
import authRoutes from './routes/auth-routes.js'
import userRoutes from './routes/user-routes.js'
import schoolRoutes from './routes/school-routes.js'
import applicationRoutes from './routes/application-routes.js';
import reviewRoutes from './routes/review-routes.js'
import openAIRoutes from './routes/ai-routes.js';
import formRoutes from './routes/form-routes.js'
import ChatbotRoutes from './routes/chatbot-routes.js';
import searchRoutes from './routes/search-routes.js';
import { errorHandler } from './middlewares/cloudinary-error-handler.js';


dotenv.config();
connectDB();

const app = express();

// ✅ Middleware to handle form-data correctly
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: [
        process.env.CLIENT_ORIGIN || "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
        "http://127.0.0.1:3000"
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

// Debug middleware to log requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Serve static files from public directory
app.use('/uploads', express.static('public/uploads'));

// Basic health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Test endpoint for frontend connectivity
app.get('/api/test', (req, res) => {
    res.json({ 
        message: 'Backend is working!', 
        timestamp: new Date().toISOString(),
        origin: req.headers.origin 
    });
});

//Routes for the API calls
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', schoolRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/form', formRoutes);
app.use('/api', openAIRoutes);
app.use('/api/chatbot',ChatbotRoutes) ;
app.use('/api/search', searchRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


app.use((err, req, res, next) => {
    console.error("Global Error:", err);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        error: err.toString()
    });
});