import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
dotenv.config();
const app = express();


// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: 'http://localhost:5121', // Adjust this to your frontend's origin
  credentials: true,
};
app.use(cors(corsOptions));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});




// roshan122003_db_user
// juciwZGP02TmXol4
// mongodb+srv://roshan122003_db_user:juciwZGP02TmXol4@cluster0.8lzkt6f.mongodb.net/