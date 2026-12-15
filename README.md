# hallo — retained learning content

Educational source removed from AdigunControl, organised for future product work. **This repository is a content collection, not a deployed product or an Admin application.**

## Browse by subject

| Subject | Contents |
| --- | --- |
| [Engineering](engineering/) | 38 formula records, calculator and electronics-reference implementations |
| [Cybersecurity](cybersecurity/) | Changed Cyber OS learning engines, tool academy, networking and learning-section fragments |
| [Programming](programming/) | Browser practice terminals and command-learning references |
| [Cross-domain tools](cross-domain/) | Mega Tools execution engine, technical workbench and resource-library code covering engineering, Linux/programming, networking, data and conversions |
| [Migration inventory](migration/inventory.json) | Source commit, original paths, checksums and existing destinations |
| [Already relocated](migration/ALREADY_RELOCATED.md) | Material kept in its existing repository rather than copied here |

## What the counts mean

The old Mega Tools **index has 1,088 entries across eight subject categories**. It already exists in the Global repository, so it is not duplicated here. This repository receives the outstanding execution/reference code. An indexed item is not proof of a working calculator: the engine distinguishes implemented tools from reference-only entries.

The 38 formula records are preserved in full. Existing product calculators may implement the same mathematics independently; exact source-file comparison does not imply semantic uniqueness. No completed product implementation was imported.

## Using this material

These are preserved legacy JavaScript modules and extracted educational HTML sections. They depend on their original DOM IDs and, in some cases, data already stored elsewhere. They are **not standalone pages** and no new website, backend or cross-product runtime dependency is introduced. Subject READMEs identify the modules and integration work still required.

No book archive, credentials, account database, audit log, privileged assistant or Admin API implementation is included. Original upstream references remain in the files. See [source and rights notes](SOURCES_AND_RIGHTS.md).

Run `node scripts/verify.mjs` and `node --test tests/*.test.mjs` to verify this collection.
