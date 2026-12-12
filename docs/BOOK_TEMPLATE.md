# New book review

Copy this sheet per document. Keep unpublished or sensitive source details outside the public site. Follow the [development guide](../DEVELOPMENT.md).

| Field | Verified value |
|---|---|
| Exact title, type and edition | |
| Publication authorization | |
| Slug, URL and progress key | |
| PDF SHA-256 and physical page count | |
| Page sizes, rotation and columns | |
| Working branch and release commit | |
| Content reviewer and date | |

## Coverage ledger

Add rows until every page, note, warning, form and appendix is accounted for. Record a reason for original-only material and any question coverage gap.

| PDF pages | Heading or item | Block IDs | Crop IDs | Map relationship | Quiz coverage | Checked |
|---|---|---|---|---|---|---|
| | | | | | | |

## Evidence checks

| Test | Source page and expected result | Observed result |
|---|---|---|
| Definition question | | |
| Responsibility or process question | | |
| Exception or qualification | | |
| Appendix instructions | | |
| Unsupported or other-book question | No unsupported answer | |
| Wrong quiz answer | Explanation and highlighted passage | |
| Continued paragraph or split form | Correct order and intact borders | |

## Release gates

- [ ] Original PDF verified. All pages accounted for. Warnings, numbers, units and qualifications checked against the source.
- [ ] Shelf title, cover, edition, count, search, book entry and return link checked.
- [ ] No inherited document-specific text, examples, role names, crops, coordinates or progress keys.
- [ ] RTL typography and spacing reviewed. Local font and license included.
- [ ] Every section opens. Each concept-map leaf links to supporting text. Closing review is source-based.
- [ ] Every crop inspected at normal size and zoom. Instructions remain readable without duplicated form fields.
- [ ] Citation targets verified for text, questions and quiz answers. Record any approximate locations.
- [ ] Each quiz item has one correct option, distinct alternatives, an explanation and a reference. Scores and missed-item retry verified.
- [ ] Structural and JavaScript checks passed. Browser console and network checked for errors.
- [ ] 375, 768 and 1280 px checked. Keyboard navigation, dialogs, offline opening, refresh and deep links tested.
- [ ] Progress remains separate across books. Existing links and the first book still work.
- [ ] Published version verified on the live library, including the new reader and an existing reader.

Record any unresolved issue, impact and decision before release. Leave a failed gate unchecked.
