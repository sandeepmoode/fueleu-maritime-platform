import { Request, Response } from 'express';
import { BankingRepository } from '../../../outbound/database/BankingRepository';
import { ComplianceRepository } from '../../../outbound/database/ComplianceRepository';

const bankingRepo = new BankingRepository();
const complianceRepo = new ComplianceRepository();

export class BankingController {
  
  static async bankSurplus(req: Request, res: Response) {
    try {
      const { shipId, year, amount } = req.body;
      if (amount <= 0) return res.status(400).json({ error: 'Can only bank a positive surplus amount' });

      await bankingRepo.bankSurplus(shipId, year, amount);
      res.json({ message: 'Surplus banked successfully', bankedAmount: amount });
    } catch (error) {
      res.status(500).json({ error: 'Failed to bank surplus' });
    }
  }

  static async applyBanked(req: Request, res: Response) {
    try {
      const { shipId, year, amount } = req.body;
      const totalBanked = await bankingRepo.getTotalBanked(shipId);
      
      if (amount > totalBanked) {
        return res.status(400).json({ error: `Insufficient banked balance. You have ${totalBanked} available.` });
      }

      await bankingRepo.applyBanked(shipId, year, amount);
      res.json({ message: 'Banked amount applied successfully', appliedAmount: amount, remainingBank: totalBanked - amount });
    } catch (error) {
      res.status(500).json({ error: 'Failed to apply banked amount' });
    }
  }

  static async getBankedBalance(req: Request, res: Response) {
    try {
      const shipId = req.query.shipId as string;
      if (!shipId) return res.status(400).json({ error: 'shipId query parameter is required' });

      const totalBanked = await bankingRepo.getTotalBanked(shipId);
      res.json({ shipId, availableBankedCb: totalBanked });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch banked balance' });
    }
  }
}