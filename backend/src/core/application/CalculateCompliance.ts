import { Route } from '../domain/Route';
import { TARGET_INTENSITY_2025, ENERGY_CONVERSION_FACTOR } from '../domain/Compliance';

export class CalculateCompliance {
  
  // Calculates the Compliance Balance (CB)
  static execute(route: Route): number {
    // Energy in scope (MJ) ≈ fuelConsumption × 41 000 MJ/t
    const energyInScope = route.fuelConsumption * ENERGY_CONVERSION_FACTOR;

    // Compliance Balance = ( Target − Actual ) × Energy in scope
    // Positive CB -> Surplus; Negative -> Deficit
    const complianceBalance = (TARGET_INTENSITY_2025 - route.ghgIntensity) * energyInScope;

    return complianceBalance;
  }

  // Calculates the percentage difference for the Compare Tab
  static getPercentDifference(baselineIntensity: number, comparisonIntensity: number): number {
    // Formula: percentDiff = ((comparison / baseline) − 1) × 100 
    return ((comparisonIntensity / baselineIntensity) - 1) * 100;
  }
}