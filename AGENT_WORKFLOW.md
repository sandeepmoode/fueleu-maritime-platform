# AI Agent Workflow Log

## Agents Used
- Gemini 3.1 Pro (via Chat)

## Prompts & Outputs
**Phase: Backend Core Domain Setup**
*Prompt used:* "Generate pure TypeScript domain models for Route and ShipCompliance based on the Fuel EU Maritime regulation (Target Intensity 89.3368, Energy factor 41000). Also generate an IRouteRepository port interface. Ensure strict Hexagonal Architecture with no ORM dependencies."

*Validation / Corrections:* The AI successfully isolated the domain logic from the Prisma ORM. I verified that `TARGET_INTENSITY_2025` was set exactly to 89.3368 as per the assignment brief.


**Phase: Core Application Math (Fuel EU Formulas)**
*Prompt used:* "Write a static TypeScript class in the application layer to calculate the Compliance Balance. Use the formula: Compliance Balance = (Target - Actual) * Energy in scope. Also include the percentage difference formula for the Compare tab: ((comparison / baseline) - 1) * 100."

*Validation / Corrections:* The AI successfully applied the formulas from Annex IV. I verified that the Energy in scope calculation correctly multiplies `fuelConsumption` by the 41000 MJ/t constant before applying the main CB formula. No ORM or Express logic was hallucinated into the application layer.


**Phase: Outbound Adapters (Prisma Repositories)**
*Prompt used:* "Generate outbound adapter classes implementing IRouteRepository and IComplianceRepository using Prisma. Ensure the methods map Prisma data objects back to pure TypeScript Domain objects before returning them."

*Validation / Corrections:* The AI successfully isolated the Prisma dependency. In `setBaseline`, the AI correctly handled unsetting the previous baseline before setting the new one to ensure only one route acts as the baseline at a time. I also verified the `upsert` logic correctly utilizes the composite unique key (`ship_id_year`) for compliance records.

**Phase: Inbound Adapters (Express HTTP Controllers)**
*Prompt used:* "Generate an Express HTTP Controller for the Route entity. Map the GET /routes, POST /routes/:id/baseline, and GET /routes/comparison endpoints. Ensure it calls the CalculateCompliance Use Case for the math and returns the percentDiff and compliant flags."

*Validation / Corrections:* The AI successfully routed the requests without leaking Express (`req`, `res`) types into the core domain. I verified that the `percentDiff` formula was applied correctly using the baseline data, and the `compliant` flag correctly checks against the 89.3368 target intensity.

**Phase: Pooling Logic (Article 21 Compliance)**
*Prompt used:* "Generate the CreatePoolUseCase for the Hexagonal application layer. It takes an array of ships and their current Compliance Balances. Implement greedy allocation: sort members descending by CB, transfer surplus to deficits. Ensure the total sum is >= 0, deficit ships don't exit worse, and surplus ships don't exit negative. Throw an error if invalid."

*Validation / Corrections:* The AI effectively built the greedy allocation algorithm using a two-pointer approach (surplusIndex and deficitIndex). I verified that `Math.min(needed, available)` strictly enforces the rules that surplus ships cannot go negative and deficit ships do not take more than they need. The logic is entirely isolated from external dependencies.