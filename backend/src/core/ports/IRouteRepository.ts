import { Route } from '../domain/Route';

export interface IRouteRepository {
  findAll(): Promise<Route[]>;
  findById(id: number): Promise<Route | null>;
  setBaseline(id: number): Promise<void>;
  getBaseline(): Promise<Route | null>;
}