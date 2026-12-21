# How to add resources (no code needed)

## FREE PDF / worksheet / eBook
Upload the PDF into the matching folder:
- `resources/free/ebooks/`  - `resources/free/worksheets/`  - `resources/free/formula-sheets/`  - `resources/free/notes/`  - `resources/free/mock-tests/`

The file name becomes the title: `algebra-linear-equations-worksheet-1.pdf` -> "Algebra Linear Equations Worksheet 1".
Optional: add a same-name `.json` next to it for a custom title and short description:
`{"title":"Linear Equations Worksheet 1","description":"20 SAT-style questions with answers.","order":1}`

## PAID eBook / worksheet
1. Upload the PDF to **Superprofile** (never into this repo - anything in GitHub is publicly downloadable).
2. Copy its Superprofile product link.
3. Create `resources/paid/<any-name>.json`:
`{"title":"SAT Math Algebra eBook","category":"ebooks","description":"Short description","price":"Rs 499","superprofileUrl":"https://superprofile.bio/...","order":1}`
Categories: ebooks, worksheets, formula-sheets, notes, mock-tests. Leave `superprofileUrl` empty to show "Enquire on WhatsApp".

Commit to `main`; the site rebuilds in ~1-2 minutes. Free worksheets, notes, formula sheets and mock tests also appear on the Practice page.

## Blog posts
See content/blog/README.md: add a .md file in content/blog/ and commit.
## Topic pages
If a file name contains linear-equations, systems-of-equations, inequalities, algebraic-expressions or word-problems, it also appears on that topic page.
