# Helium MRI Boil-Off Clock

**Question:** How many litres of Earth’s non-renewable helium evaporate per MRI magnet every decade?

> Helium-4 atmospheric escape physics + boil-off ledger comparing legacy vented magnets (1,700 L), modern zero-boiloff, and 7 L sealed magnets.

Part of the open-calculation Tier 3 series (`#314`, `Supply-chain ghosts & chokepoints`). Parent scaffold: `ChokepointAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/helium-mri-boiloff-irreplaceable-clock/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Quench probability varies dramatically with power stability and operator maintenance.
- Does not model helium recycling price curves or non-MRI helium demand (rockets, fiber optics).

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
