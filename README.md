# Clad Materials Engineering Calculator

A local-first React/TypeScript engineering tool for physical and **in-plane electrical** analysis of 2–5 layer metallic clad strip. V1 calculates layer thickness, volume and mass fraction, composite density, mass, effective conductivity/resistivity, %IACS, sheet and strip resistance, current share, and same-geometry pure Cu/Al comparisons.

## Setup

```bash
npm install
npm run dev
```

Production and test checks:

```bash
npm run build
npm test
```

## Architecture

- `src/data/`: centralized nominal material library
- `src/types/`: material, layer, and result contracts
- `src/utils/`: SI unit conversion and engineering formatting
- `src/calculations/`: pure, UI-independent thickness, density, mass, validation, and electrical functions
- `src/components/`: inputs, transparent results, comparison, validation, and assumptions
- `src/tests/`: dimensional and calculation verification

## V1 calculations

For thickness/volume fractions `fᵢ`, total thickness `t`, density `ρᵢ`, and electrical resistivity `rᵢ`:

- Layer thickness: `tᵢ = fᵢ t`
- Composite density: `ρc = Σ(fᵢρᵢ)`
- Mass per area: `m/A = ρc t`; mass per length is `(m/A)w`; total mass is `(m/A)wL`
- Mass fraction: `fᵢρᵢ / Σ(fⱼρⱼ)`
- Effective conductivity: `σeff = Σ(fᵢ/rᵢ)`
- Effective resistivity: `reff = 1/σeff`
- IACS: `100 σeff / 58.0 MS/m` (nominal reference)
- Sheet resistance: `Rs = reff/t`
- Strip resistance: `R = reff L/(wt) = Rs L/w`
- Current share: `(fᵢ/rᵢ) / Σ(fⱼ/rⱼ)`

All inputs are normalized to SI, calculations retain full floating-point precision, and rounding occurs only for display.

## Electrical model

V1 assumes current flows along the strip, parallel to the clad layers, so layers are parallel conductive paths. It assumes perfect contact and uniform longitudinal electric field. It intentionally does not calculate through-thickness resistance.

## Material data

The centralized library contains nominal room-temperature bulk values for copper, aluminum, nickel, SS304, SS316, carbon steel, titanium, and Invar 36. Values are representative, not guarantees for every grade, alloy, temper, processing history, or temperature. The IACS reference is a documented nominal 58.0 MS/m.

## Limitations

V1 excludes interface/contact resistance, intermetallic compounds, temperature dependence, thin-film effects, anisotropy, thermal conduction, mechanics, cost, work hardening, and through-thickness conduction.

## Future work

Potential modules include through-thickness electrical resistance and intermetallic interfaces; in-plane/through-thickness thermal calculations; neutral-axis, stiffness and strain mechanics; cost optimization; custom materials; and data export.

## GitHub Pages deployment

Pushes to `main` automatically build and deploy the production bundle through the **Deploy to GitHub Pages** workflow. The project site is served from `/clad-materials-calculator/` and its live URL is shown in the workflow's `github-pages` deployment environment after a successful run.

Before the first deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** in the GitHub repository.
