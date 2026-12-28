# Join Kiln

![Original fictional craft-key connection board](site/kiln.svg)

**A small relational table-join workshop.** Join Kiln gives you two invented craft catalogues and lets you inspect how exact or normalized key comparison, duplicates and missing keys affect inner and outer joins. Set a row aside, compare row cardinality, examine the match-key ledger, and filter the actual joined output.

This is a local teaching simulation, not a connected database, real data matching decision, administrative-data system, collection verification, craft-process instruction or official hackathon entry.

## Start locally

No runtime dependencies or external service are needed. Node 20+ is used for tests; a local HTTP server delivers the static files.

```sh
npm test
python3 -m http.server 8080 --directory site
```

Open http://localhost:8080/. Direct file opening is unsupported because the fictional catalogue is loaded as a local HTTP resource. Browser QA setup is described in [testing](docs/TESTING.md).

## Explore a connection

1. Choose Glaze sample bench, Paper swatch drawer or Empty-key tray.
2. Inspect the left and right records, including their raw key and computed match key. Uncheck a source row to exclude it from the join.
3. Choose Exact text or Trim + lowercase. Null, empty strings and whitespace-only keys never match under either policy.
4. Choose Inner, Left outer, Right outer or Full outer. The paired count and unmatched input counts remain relationships between included inputs. Output count changes with the join type.
5. Inspect the key ledger. A repeated key with two left and two right records produces four pair rows. The model preserves multiplicity rather than selecting one arbitrary match.
6. Filter the output by class or match-key group. The filter controls affect only the view; they do not alter input inclusion, policy, output cardinality or ledger. The table's horizontal scroll region is explicitly focusable at narrow widths.
7. Undo restores the previous successful row-inclusion snapshot. Restore inputs includes all rows again, retaining the current policy and join. A scenario change resets the whole example to the exact-text inner join.

### Worked starting example

Glaze sample bench contains two A1 records on each side, yielding four matching pairs. Three left and three right rows remain unmatched under exact text. Inner yields four rows; Left outer and Right outer each yield seven; Full outer yields ten. Trim + lowercase additionally allows raw key " b2 " to match "B2", giving five pairs and two unmatched records on each side. Full outer then yields nine rows. This is not inconsistent: adding one pair replaces two previously separate unmatched output rows.

## Architecture

```text
local fictional tables
     |
included rows + key policy
     |
right-side key index / missing exclusions
     |
pair enumeration + outer preservation
  |                      |
key multiplicities     output view filters
```

Read [the model reference](docs/MODEL.md) for the exact join semantics, edge cases, count identities and independently verified comparison. The model is separate from the browser adapter. It implements a bounded equality join over local objects, not SQL execution or a live database.

## Inspiration

The official [2025 GovTech Hackathon DATA Challenge](https://hackathon.govtech.saarland/en/docs/challenges/data-challenge/) discusses making administrative open data easier to compile and use. This independently created conceptual exercise addresses one fundamental table-combination problem using wholly invented rows. The [PostgreSQL table expressions documentation](https://www.postgresql.org/docs/current/queries-table-expressions.html) provides a primary conceptual explanation of inner and outer join semantics. No external database, competition material, participant code, administrative records or official assets are used. [Provenance](docs/PROVENANCE.md) explains the boundaries.

## Documentation

- [Model and count identities](docs/MODEL.md)
- [Original data provenance](docs/PROVENANCE.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Testing and Pages operations](docs/TESTING.md)
- [Security and privacy](SECURITY.md)
- [Contributing](CONTRIBUTING.md)
- [Support](SUPPORT.md)
- [Rights notice](NOTICE.md)

No account, identity data, uploads, exports, analytics, storage or external submission. Refresh ends the fictional session. There is no active registry or release workflow and no separate reuse license is granted.

## Verified hosted source preview

[Open Join Kiln](https://brajesh31-dev.github.io/join-kiln/). On 2026-12-28, exact source commit `7f1dc751c330da07c69ad1756d009c46312822d5` passed [Pages/browser verification](https://github.com/brajesh31-dev/join-kiln/actions/runs/52283980113) and [CodeQL](https://github.com/brajesh31-dev/join-kiln/actions/runs/52283980141). Ten expected public resources matched their source bytes; an unknown route returned the exact custom HTTP 404. In actual live browser interaction, the Glaze sample bench exact inner join yielded four pairs and three unmatched on each side. Trim + lowercase with full outer join yielded five pairs, two unmatched on each side, nine output rows. Excluding the second A1 tile reduced pairs to three and output to seven; Undo restored five pairs and nine output rows. All four GitHub security alert lists showed zero open findings, the repository had one main branch and no open PRs or issues. This is a point-in-time source-preview check, not a reuse licence, data-quality or real matching-decision assurance.
