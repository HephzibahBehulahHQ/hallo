# Remaining development backlog

Migration continues in verified batches. Completed names are removed only after the receiving product passes its live release checks; the records are kept in release-evidence.json. Nothing remaining in this folder is presented as a completed product.

| Folder | Remaining work |
|---|---|
| `engineering/` | Unverified legacy calculator/library variants and their original quantity/formula definitions. Audit each variant against the receiving product before rebuilding anything. |
| `cybersecurity/` | Unverified interactive engines, academy content and residual reference records not proved migrated. |
| `cross-domain/` | Graph/tree/project/workbench behavior and unmatched resource context. |
| `programming/` | Unverified terminal/runtime behavior and residual topic notes. This is not a host shell. |
| `tests/` | A retained catalogue lifecycle fixture for future integration work. |
| `legacy-toolbox-backlog.csv` | Unmatched names from the old generic catalogue. Names alone are not implemented tools or validated formulas. |

## What was removed

Verified migrated formula/reference content, audited source definitions, retired presentation fragments/styles and the generic arithmetic runner are removed. Exact migrated data and associated topic aliases/routes are stripped out of mixed files. The remaining files are source material requiring integration; some original interfaces will therefore need adaptation before use.

The cleanup inventory accounts for all 66 original tracked files using their original hashes. It records exact-data receiver mappings, retained file hashes and retirement decisions. `release-evidence.json` identifies the verified receiving releases. The original source rights remain preserved in both receiving repositories; they are not a blanket licence for unrelated third-party content.

## Rules for later work

1. Review one specific remaining behavior and its dependencies before implementation.
2. Compare against both receiving products and reuse an existing owned interface where appropriate.
3. Keep real named quantities, units, validation and four languages. Never restore the generic runner.
4. Do not equate catalogue counts, graph nodes or aspirational targets with working tools.
5. Release and verify the receiving product before removing its remaining source material here.

No application entrypoint, shared runtime, credentials, account changes or deployment is introduced here. No Admin repository was accessed or changed.
