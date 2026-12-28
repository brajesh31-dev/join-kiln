# Bounded relational join model

## Input rows and keys

The scenario has two ordered lists of rows, called left and right. Each row contains a side-local unique identifier, a short fictional label and either a string key or null. Each side is bounded to sixteen records for a maximum of 256 paired combinations; included fixtures are smaller. The validator rejects duplicate row IDs, malformed values, long labels, invalid keys and invalid scenario metadata. The model validates excluded IDs before evaluation. Input order determines output presentation within each side, rather than implying any substantive ranking.

Key policy is explicit. Exact text compares nonmissing strings without trimming ordinary surrounding whitespace or changing case. Trim + lowercase first trims and lowercases using JavaScript string methods. Both policies classify null, empty and whitespace-only strings as missing before comparison. Missing keys do not enter the right-side key index and never pair with any key, including another missing key. This is a specific toy missing-key convention informed by SQL null semantics, not a universal convention for all data systems. There is no numeric coercion, locale collation, Unicode normalization, fuzzy matching or identifier inference. Exact "01" and "1" remain different strings. Trim + lowercase may merge originally different keys; the ledger exposes raw and computed keys so that the consequence is visible.

## Pair generation

Filter out explicitly excluded left and right rows. For each right row with a nonmissing key, append it to that key's ordered bucket in a map. Then iterate the included left rows in original order. A left nonmissing key retrieves its bucket. Emit one pair for every member of that bucket, mark those right row IDs as matched and update pair count. Empty buckets or missing left keys count as unmatched left. At the end iterate included right rows; any right ID not marked counts as unmatched right. The index preserves every matching row, including duplicates with the same key but distinct row IDs. A pair contains the original left object, original right object, match key and class; unmatched rows contain null in the absent side. No original record is changed by joining.

Inner emits only pairs. Left outer appends each unmatched left row at its position in the left traversal. Right outer emits pairs plus unmatched right rows. Full outer emits pairs plus both sets of unmatched rows. This row ordering is a local presentation rule, not a guarantee about SQL without ORDER BY. The name of each result matches its standard equality-join concept; no actual SQL command or database engine is used.

## Count identities

For each nonmissing computed key k, let L(k) be the number of included left rows with that key and R(k) the included right count. Then pair count P is the sum of L(k)R(k) over nonmissing keys. For any key present on one side only, its product is zero. The missing-key ledger may show repeated entries on both sides, but its product is deliberately zero because missing values are not eligible for matching.

Let U_L and U_R be the numbers of included left and right rows with no eligible match. Inner output equals P. Left outer output equals P + U_L. Right outer output equals P + U_R. Full outer output equals P + U_L + U_R. These counts are independent of any result filter, which only selects displayed rows.

The ledger labels nonmissing group shape as one-to-one, one-to-many, many-to-one, many-to-many or one side only using included multiplicities. It is a cardinality explanation, not a quality score. A high pair count may simply reflect many repeated records. No inference about correct deduplication is made. The model never chooses a single record arbitrarily or merges labels.

## Example and edge case

Glaze sample bench starts with five left and five right rows. A1 appears twice on each side: four pairs. Raw " b2 " and "B2" differ under exact policy, as do C3 and D4; null and empty also never match. The result is 4 pairs, 3 unmatched left and 3 unmatched right. Full outer yields 10. Under trim + lowercase, b2 pairs once, leading to 5 + 2 + 2 = 9 full outer rows. Exclude one A1 left row: there is now one A1 left record with two right records, so two pair rows disappear. Full outer becomes seven. Undo restores nine.

Empty-key tray has three left rows and two right rows. Four of the records have missing keys including whitespace and null. Under either policy inner produces zero; full outer produces five separate records. The missing-group filter shows four unmatched records, not four pair rows. If all input rows are excluded, the ledger and output are both empty, and no phantom record is emitted.

## Independent test oracle

The oracle does not use the production map index. For each scenario, it forms all included left/right combinations in nested loops and independently normalizes keys. It records matched pairs, then finds unmatched rows through a search over those pairs. It computes each outer output independently and compares canonical serialized tuples, aggregate counts and ledger sum against the indexed evaluator. Across the three fixture sizes (10, 9 and 5 total rows), all 2^10 + 2^9 + 2^5 inclusion masks combine with four join modes and two policies: 12,544 cases. Additional tests assert known multiplicity, all missing keys, exact policy, literal key "all" distinct from the filter sentinel, immutable undo, invalid data and canonical local source conditions. This demonstrates implementation equivalence on the synthetic fixtures, not correctness of real-world data links.
