# Adding a Persian document to Grid Safety

Use this guide for every new book. The [live library](https://xromenx.github.io/grid-safety/) and the [first reader](https://xromenx.github.io/grid-safety/#book) are the visual reference. Start by copying the [book review template](docs/BOOK_TEMPLATE.md) into the working notes for the new book. Keep private notes outside the published directory.

**Definition of done** — A reader can find the book, study each section, understand its concept map, open an exact citation, see each original form beside its instructions, and review quiz mistakes. The original book and saved progress still work.

## 1. Set up an isolated reader

This is a static GitHub Pages site. Opening a PDF alone does not create a book. The root currently holds both the library and the first book. Leave those paths and existing hash links intact. Give each new book its own folder under `books/<slug>/`. Use lowercase ASCII and hyphens. Use a distinct edition slug if paragraph IDs change.

For example, the following prepares a working copy for a future battery service manual. It copies the interface only. Run it from the repository root on a working branch.

```sh
slug=battery-service
book="books/$slug"
mkdir -p books
mkdir "$book" && mkdir "$book/pages" &&
  cp index.html app.js reader.js study.js extra.css font.woff2 FONT-LICENSE.txt sky.svg "$book/"
```

Stop if the folder already exists. Supply the book’s own `source.pdf`, `pages/1.webp` through `pages/N.webp`, `data.js`, `positions.js`, `plates.js`, and `cover.svg`. The working copy still contains first-book logic. Complete the replacement checklist below before registering it. Never publish the sample entry or another book’s content as a placeholder.

### Replacement checklist

| File in the new folder | Reuse | Replace or adapt |
|---|---|---|
| index.html | Persian RTL shell, local font, reader dialogs, navigation order | Browser title, document labels, CSS and JS version strings |
| app.js | Routing, cards, references, dialogue and progress controls | Hero, date, chapter types, counts, section indices, role matching, article assumptions, sample questions and answer rules |
| reader.js | Inline image pattern, quiz category selector | Form boundaries, insertions, relationships, question bank, labels, display exclusions and source vocabulary |
| study.js | Typography helper, quiz feedback, map connectors | Review all text substitutions, replace facts, topics, distractors, branch definitions and numeric node IDs |
| extra.css and inline styles | Same layout, palette, breakpoints and focus states | Only accommodate content-specific needs. Apply intentional design changes to every reader |
| Root reader.js | Existing books and library search | Append a single entry to the root books array after QA |

In the child reader, send the header library link to `../../index.html`. Make an empty hash open the child’s book by default. Keep `#book`, `#quiz`, `#2/map` and `#2/text/14/0` style routes. The numbers are array indices, not printed article numbers. Remove the child’s duplicate shelf. Store progress under a key such as `grid-safety:battery-service:v1:done` in both read and write paths. Preserve the existing root key `gridDone`.

Keep asset URLs relative. Load data, coordinates, plates, reader, study and app scripts in that order. Do not introduce analytics, cloud APIs, external fonts, credentials or a build requirement. Keep the Vazirmatn license with the font. Test locally without network access.

## 2. Establish the source and page inventory

1. Confirm the PDF may be published publicly. Record its exact title, edition as printed, SHA-256, page count, rotated pages and page sizes. Use `pdfinfo -box source.pdf` and `sha256sum source.pdf` or platform equivalents. Preserve the original bytes.
2. Inventory **every physical page**, including cover letters, footnotes, notices, annexes, blank pages, tables and drawings. Map each item to a section or a documented original-only view. Preserve numbering, order, exceptions and cross-references.
3. Render complete, uncropped, correctly rotated pages to local WebP files. Start at about 2.5 pixels per PDF point. Inspect the smallest text and symbols. Use one-based physical page numbers everywhere. Show printed numbering separately if it differs.
4. Extract Persian text in reading order. Read the right column before the left on two-column pages. Keep every paragraph on its physical page, splitting continuations into separate blocks. For scans, proofread OCR against the page before exposing text to search or quizzes.
5. Keep all technical claims within this PDF. Never fill gaps from another manual. An unclear value belongs in the original-page view until verified. Do not infer a current legal status or silently update an edition.

## 3. Preserve the reader’s visual language

| Element | Standard |
|---|---|
| Language | UTF-8, `lang="fa"`, `dir="rtl"`, local Vazirmatn, Persian display digits. Isolate Latin codes and units with `bdi` where needed. |
| Palette | Navy `#102c40`, mint `#66e5c4`, paper `#f4f6f7`, ink `#102b3c`, secondary text `#546a79`. Use yellow for source highlights. |
| Shelf | One illustrated cover per book, matching the existing proportions, type, exact Persian title, edition, physical page count and opening action. Keep the title as text. Use a decorative illustration that cannot be mistaken for an operating diagram. |
| Reader | Same hero, start/resume action, original PDF download, progress bar, section cards, appendices and closing review. Derive totals from the new document. |
| Reading | Use the existing 1110 px outer width, 820 px article width, 18 px prose and 2.2 line height. At 720 px and below use one column and 17 px prose. Only the image viewer may scroll horizontally. |
| Navigation | Preserve «کتابخانه»، «آزمون»، «اصل سند»، «پرسش از متن»، «نقشه ذهنی» and «ثبت مطالعه». Use «راهنما و تصویر» when artwork accompanies instructions. |
| Accessibility | Keyboard-accessible controls, visible focus, meaningful Persian labels, text feedback in addition to color, legible zoom and a way to close every dialog. |

### Persian copy review

Use Persian ی and ک, standard punctuation, and the zero-width non-joiner U+200C where required. Check the display text separately from the normalized search index.

| Extracted | Display |
|---|---|
| آییننامه | آیین‌نامه |
| بهرهبرداری | بهره‌برداری |
| دستگاهها | دستگاه‌ها |
| میباشد | می‌باشد |
| نام ،عنوان | نام، عنوان |

Preserve technical codes, decimal separators, signs, units, dates and the exact force of «باید»، «نباید» and exceptions. Avoid blanket replacements inside unrelated words. Check the opening, middle and end of every section, plus every numeric limit and warning.

## 4. Build linked data

The following is a **schema illustration**, not book content. Use JSON literals assigned to the named constants so the validator can read them.

```js
// data.js — section → group → [physical page, source paragraph]
const sections = [
  ["عنوان بخش", [
    ["عنوان بند", [[1, "متن بند"], [2, "ادامهٔ بند"]]]
  ]]
]
```

```js
// positions.js — section-group-paragraph → [left, top, right] per line
const boxes = {"0-0-0":[[100,200,370]],"0-0-1":[[110,170,380]]}
```

```js
// plates.js — an empty array is valid when there are no illustrations
const plates = []
```

The key `0-0-1` identifies the second paragraph of the first group in the first section. Use it consistently in highlights, chat, quiz feedback and inserted artwork. Freeze the order before linking. Regenerate and recheck all dependent IDs after reordering.

**Geometry is book-specific.** The current renderer assumes a page of 842 × 1191 points, fixed line height, and two columns. For a different page size, use the displayed page’s width W and height H after rotation. In `paint()`, set right to `100 × (W − right) / W`, top to `100 × top / H`, and width to `100 × (right − left) / W` percent. Scale the line height, scrolling target and SVG image size with the same geometry. For mixed sizes, use dimensions per page. Never transplant first-book coordinates. Verify both columns, continued paragraphs and zoomed mobile views.

### Forms, tables and figures

- Keep the explanatory paragraphs searchable and readable. At the exact insertion point, display the cropped original image. Never retype the form fields, dotted blanks, stamps, wiring symbols or signatures. Avoid both duplicate OCR and missing instructions.
- The existing plate tuple is `[page, side, top, bottom]`, with side 0 for left and 1 for right. The reader’s `plate()` currently chooses horizontal bounds and captions using first-book constants. Replace these with measured bounds and labels for the new source. Use per-crop bounds for full-width or irregular layouts.
- Set `insertions["i-j-k"]` to an ordered array of zero-based plate indices after that block. Use `"i-end"` only for artwork closing the section. Split mixed paragraphs before cropping. Show both sides and continuation pieces in order.
- In the SVG, use `viewBox="left top width height"` over the original page image. Confirm the complete outer border, title, footnotes and last row are visible. Provide zoom and the full source page. Keep surrounding unrelated text outside the crop.

## 5. Design the study experience

**Mind map.** Start with a question the section answers. Put its subject in the center. Give each branch a specific relationship such as «چه کسی مسئول است؟»، «چه چیزی ثبت می‌شود؟» or «چه زمانی اعتبار پایان می‌یابد؟». Each leaf needs a short answer drawn from the source and a link to the supporting paragraph. Use the actual target ID for each leaf. Avoid generic «برای مقایسه», page-number branches and truncated text fragments. Check that the diagram still teaches the relationship when page numbers are hidden. Keep a connected, readable mobile tree.

**Closing review.** Derive roles from the new document’s definitions. Link responsibilities and shared provisions to evidence. Distinguish an explicit duty from a passing mention. If there are no roles, organize by the document’s own topics. Include general provisions separately. Do not carry over the first book’s role names, article ranges or counts.

**Ask the text.** Scope retrieval to the open book. Replace hard-coded first-book rules, including exclusions such as `i >= 3`. Search verified prose, including appendix instructions, while excluding blank fields and OCR debris. Use Persian question variants and source-defined synonyms. Return the relevant answer with qualifications, a passage link and the highlighted original. If unsupported, say «پاسخی در این سند پیدا نشد.» Test a question from a different book to check isolation. The current reader uses local rules and passage extraction.

**Quiz.** Build a coverage table for definitions, responsibilities, procedures, exceptions, forms and figures. Prefer direct comprehension and scenario questions. Use completion items for exact language. Do not invent technical values or procedures for distractors. Require one defensible answer, two distinct alternatives, a source-based reason and a validated reference. If source support is unclear, omit the question and record the gap.

The current quiz tuple is `[i, j, question, correct, other1, other2, explanation, k]`; k defaults to 0. Check that the selected paragraph actually answers the question. On a mistake, identify the correct answer, explain why, display the relevant passage and link to its highlighted source. Preserve shuffled choices, short practice, topic filters, score and retrying missed questions. Hide empty categories. Review generated blanks for ambiguity and split words. Count unique questions after deduplication. No fixed question quota applies.

## 6. Register, test and publish

Add one object to the existing root `books` array in [reader.js](reader.js). Example only, with metadata supplied from the future PDF:

```js
{
  type: "دستورالعمل",
  title: "دستورالعمل سرویس باتری‌های پست",
  edition: "<exact edition from the PDF>",
  count: N,
  cover: "books/battery-service/cover.svg",
  url: "books/battery-service/index.html#book"
}
```

Replace N with the verified integer. If the source has no edition, use a neutral display label or omit that field and adapt the shelf renderer. Escape display strings and use trusted relative paths. Do not ship placeholder values.

Run these from the repository root. The first command checks the existing book. For the new book set `book` to its folder and `N` to the verified page count.

```sh
python3 tools/check_book.py . --pages 26
python3 tools/check_book.py "$book" --pages "$N"
for file in "$book"/*.js; do node --check "$file" || exit 1; done
python3 -m http.server 8000 --bind 127.0.0.1
```

The [structural checker](tools/check_book.py) uses standard Python 3. It checks required files, WebP headers, block keys, page ranges and basic coordinate and plate structure. It does not derive page count from the PDF, render the interface, verify crop boundaries, or determine technical correctness. If you change the data format, update the checker and this guide in the same commit.

Complete the [review template](docs/BOOK_TEMPLATE.md). Test at 375, 768 and 1280 px, then test a local offline copy. Confirm the existing reader still works. Bump changed asset query versions together. Review the diff, publish through the repository’s existing Pages workflow on main, and verify the live shelf and both readers. If a release breaks navigation or citations, revert the release commit and verify the restored version.
