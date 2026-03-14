import { IRouteRepository } from '../../../core/ports/IRouteRepository';
import { Route } from '../../../core/domain/Route';
import { prisma } from '../../../infrastructure/db/prismaClient';

export class RouteRepository implements IRouteRepository {
  
  async findAll(): Promise<Route[]> {
    const routes = await prisma.route.findMany();
    return routes.map(r => new Route(
      r.id, r.route_id, r.vessel_type, r.fuel_type, r.year, 
      r.ghg_intensity, r.fuel_consumption, r.distance, r.total_emissions, r.is_baseline
    ));
  }

  async findById(id: number): Promise<Route | null> {
    const r = await prisma.route.findUnique({ where: { id } });
    if (!r) return null;
    return new Route(
      r.id, r.route_id, r.vessel_type, r.fuel_type, r.year, 
      r.ghg_intensity, r.fuel_consumption, r.distance, r.total_emissions, r.is_baseline
    );
  }

  async setBaseline(id: number): Promise<void> {
    // First, clear any existing baseline
    await prisma.route.updateMany({
      where: { is_baseline: true },
      data: { is_baseline: false }
    });

    // Then, set the new baseline
    await prisma.route.update({
      where: { id },
      data: { is_baseline: true }
    });
  }

  async getBaseline(): Promise<Route | null> {
    const r = await prisma.route.findFirst({ where: { is_baseline: true } });
    if (!r) return null;
    return new Route(
      r.id, r.route_id, r.vessel_type, r.fuel_type, r.year, 
      r.ghg_intensity, r.fuel_consumption, r.distance, r.total_emissions, r.is_baseline
    );
  }
}