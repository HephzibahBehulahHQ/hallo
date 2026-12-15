# Engineering

- `formulas/engineering-formulas.json`: 38 preserved engineering formula records.
- `legacy-source/engineering-calculators-local.js`: local engineering calculations and input handling.
- `legacy-source/engineering-library.js`: engineering study tools and explanatory cards.
- `legacy-source/engineering-reference.js`: formula-selection UI and electronics reference content.

These scripts retain their original implementations; they are not a new Studio. The formula UI originally fetched `/data/engineering-formulas.json`; a future standalone implementation must intentionally adapt that URL and supply its DOM rather than assume this repository provides a website.

The mixed-domain Mega Tools implementation lives under `../cross-domain/`. Existing TokenCalculator, PowerLab and other product implementations remain in their own repositories.
