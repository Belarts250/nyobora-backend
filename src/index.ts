import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import storeRoutes from './routes/store.routes';
import productRoutes from './routes/product.routes';
import navigationRoutes from './routes/navigation.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/navigation', navigationRoutes);

app.get('/', (req, res) => {
    res.send('Simba Nyobora API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
