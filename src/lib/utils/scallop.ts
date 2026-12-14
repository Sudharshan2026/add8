/**
 * A closed scalloped "sticker" outline centred on 0,0 that fits a -110..110 viewBox:
 * `bumps` rounded lobes swelling out from an inner radius of 92.
 */
export function scallopPath(bumps: number): string {
  if (!Number.isInteger(bumps) || bumps < 3) {
    throw new Error(`scallopPath needs an integer of 3 or more bumps, got ${bumps}`);
  }
  const inner = 92;
  const control = 121;
  const at = (radius: number, turn: number): string => {
    const angle = turn * Math.PI * 2;
    return `${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
  };
  let d = `M${at(inner, 0)}`;
  for (let i = 0; i < bumps; i++) {
    d += `Q${at(control, (i + 0.5) / bumps)} ${at(inner, (i + 1) / bumps)}`;
  }
  return `${d}Z`;
}
