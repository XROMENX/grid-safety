# ایمنی در عملیات انتقال نیروی برق

Open index.html locally or serve this directory as a static site. No API keys, build step, external fonts or network services. Completion marks use localStorage. Chat ranks matching Persian text passages locally and links to the original page. It does not generate interpretations. For layout, exact numbers, tables, symbols and forms consult source.pdf. Text extraction can merge words or change visual ordering. All page numbers refer to the supplied PDF. No assessment of current legal status is included.

For GitHub Pages select the main branch and root directory in Settings → Pages. The entire folder including pages/ must be deployed together.

Vazirmatn font under the included SIL OFL.

## Adding another book

Register a ready-to-read document in the books array in reader.js with title, type, edition, count, cover and url. Put its self-contained reader under a separate relative URL such as books/slug/index.html. Each book needs its own PDF, text, page images, coordinates, concepts and assessment bank. Use a unique localStorage progress key per book. Keep existing reader hashes for older links. The shelf does not ingest arbitrary PDFs automatically.

The original pages are clipped with SVG viewBox coordinates in plates.js. reader.js defines where they appear and removes transcribed form fields from the reading flow. The quiz mixes curated questions and source-based completion questions. Check the source before changing any text boundaries.

See the [development guide](DEVELOPMENT.md) and [new book review template](docs/BOOK_TEMPLATE.md) before adding a document.
