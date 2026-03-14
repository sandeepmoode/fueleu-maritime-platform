import { Request, Response } from 'express';
import { RouteRepository } from '../../../outbound/database/RouteRepository';
import { CalculateCompliance } from '../../../../core/application/CalculateCompliance';
import { TARGET_INTENSITY_2025 } from '../../../../core/domain/Compliance';

const routeRepo = new RouteRepository();

export class RouteController {
  
  static async getRoutes(req: Request, res: Response) {
    try {
      const routes = await routeRepo.findAll();
      res.json(routes);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch routes' });
    }
  }

  static async setBaseline(req: Request, res: Response) {
    try {
      // Added "as string" to fix TS2345
      const id = parseInt(req.params.id as string);
      await routeRepo.setBaseline(id);
      res.json({ message: 'Baseline set successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to set baseline' });
    }
  }

  static async getComparison(req: Request, res: Response) {
    try {
      const routes = await routeRepo.findAll();
      const baseline = await routeRepo.getBaseline();

      if (!baseline) return res.status(400).json({ error: 'No baseline is set' });

      // Added "(route: any)" to fix TS7006
      const comparison = routes.map((route: any) => {
        const percentDiff = CalculateCompliance.getPercentDifference(baseline.ghgIntensity, route.ghgIntensity);
        const isCompliant = route.ghgIntensity <= TARGET_INTENSITY_2025;

        return {
          ...route,
          percentDiff: parseFloat(percentDiff.toFixed(2)),
          compliant: isCompliant
        };
      });

      res.json({ baseline: baseline, comparison: comparison });
    } catch (error) {
      res.status(500).json({ error: 'Failed to generate comparison' });
    }
  }
}