import { Request, Response } from 'express';
import { PoolRepository } from '../../../outbound/database/PoolRepository';
import { ComplianceRepository } from '../../../outbound/database/ComplianceRepository';
import { CreatePoolUseCase } from '../../../../core/application/CreatePoolUseCase';


const poolRepo = new PoolRepository();
const complianceRepo = new ComplianceRepository();

export class PoolingController {
  static async createPool(req: Request, res: Response) {
    try {
      const { year, shipIds } = req.body; 
      if (!year || !shipIds || !Array.isArray(shipIds)) {
        return res.status(400).json({ error: 'Invalid request body' });
      }

      const membersData = [];
      for (const shipId of shipIds) {
        const compliance = await complianceRepo.getCompliance(shipId, year);
        if (!compliance) return res.status(400).json({ error: `No compliance for ${shipId}` });
        membersData.push({ shipId: compliance.shipId, cb: compliance.cbGco2eq });
      }

      const results = CreatePoolUseCase.execute(membersData);
      await poolRepo.createPool(year, results);

      res.json({ message: 'Pool created successfully', year: year, allocations: results });
    } catch (error: any) {
      res.status(400).json({ error: error.message || 'Failed to create pool' });
    }
  }
}