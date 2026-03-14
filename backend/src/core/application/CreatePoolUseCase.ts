export class CreatePoolUseCase {
  static execute(members: { shipId: string, cb: number }[]) {
    const totalCb = members.reduce((sum, m) => sum + m.cb, 0);
    if (totalCb < 0) throw new Error("Pool invalid: Total sum must be >= 0");

    let results = members.map(m => ({ shipId: m.shipId, cbBefore: m.cb, cbAfter: m.cb }));
    results.sort((a, b) => b.cbBefore - a.cbBefore);

    let surplusIdx = 0;
    let deficitIdx = results.length - 1;

    while (surplusIdx < deficitIdx) {
      let sShip = results[surplusIdx]!;
      let dShip = results[deficitIdx]!;
      if (sShip.cbAfter <= 0) { surplusIdx++; continue; }
      if (dShip.cbAfter >= 0) { deficitIdx--; continue; }

      let transfer = Math.min(Math.abs(dShip.cbAfter), sShip.cbAfter);
      sShip.cbAfter -= transfer;
      dShip.cbAfter += transfer;
    }
    return results;
  }
}