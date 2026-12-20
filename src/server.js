import express from 'express';
import dotenv from 'dotenv';

import { requestLogger } from './middleware/requestLogger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import itemRoutes from './routes/itemRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(requestLogger);

app.use(express.json());

app.use('/api/items', itemRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Campus Lost & Found API running on http://localhost:${PORT}`);
  console.log(`Demo role: ${process.env.DEMO_ROLE || 'not set'}`);
});
