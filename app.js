import express from 'express';

import swaggerUi from 'swagger-ui-express';
import { connectDB } from './src/config/db.js';
import { setupRoutes } from './src/routes/index.js';
import dotenv from 'dotenv';
import { specs } from './src/config/zodSpec.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

connectDB();
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

setupRoutes(app);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
