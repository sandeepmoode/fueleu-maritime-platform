import express from 'express';
import cors from 'cors';
import { RouteController } from '../../adapters/inbound/http/controllers/RouteController';
import { BankingController } from '../../adapters/inbound/http/controllers/BankingController';
import { PoolingController } from '../../adapters/inbound/http/controllers/PoolingController';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Existing Routes
app.get('/routes', RouteController.getRoutes);
app.get('/routes/compare', RouteController.getComparison);
app.post('/routes/:id/baseline', RouteController.setBaseline);

// Banking Routes
app.post('/banking/bank', BankingController.bankSurplus);
app.post('/banking/apply', BankingController.applyBanked);
app.get('/banking/balance', BankingController.getBankedBalance);

// NEW: Pooling Route
app.post('/pooling/create', PoolingController.createPool);

app.listen(port, () => {
  console.log(`🚀 FuelEU Backend Server running on http://localhost:${port}`);
});