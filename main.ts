import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Clean a 999-row signup list in one spill (Excel 365), paste in B2:
=IFERROR(SORT(UNIQUE(FILTER(TRIM(A2:A1000),TRIM(A2:A1000)<>""))),"")

Use when: names arrive padded, duplicated and blank-spotted and you need one sorted mail-merge list — no helper column or Remove Duplicates, and it re-cleans itself as A changes.

Example (A messy -> B result):
"  Mia  Lee " -> Ana Park
Ana Park      -> Mia Lee
Mia Lee       -> Sam Ortiz
(blank)
" Sam Ortiz "
Ana Park

Error checklist:
- #SPILL! : clear B3:B1000; the answer spills from B2 alone.
- #NAME? : needs Excel 365; older Excel has no FILTER/UNIQUE/SORT.
- "Duplicates" left: TRIM fixes spaces only; "Ana Park" vs "A. Park" or a typo stays separate — fix spelling in A.
- Numbers sort as text: TRIM returns text, so use for names, not ID codes needing numeric order.
- Rows missing: data past row 1000 is ignored — raise all 1000s together; header stays in row 1, outside the range.
- Blank result: A2:A1000 is all empty (IFERROR hides the #CALC!).`;

// The grader provides /output, but create it defensively so a local run
// in a bare sandbox cannot fail on a missing directory.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
