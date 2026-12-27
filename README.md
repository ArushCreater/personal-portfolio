# arushsingh.com

Next.js. The homepage is one WebGL2 pixel field (`src/field`) that takes a new shape for each section.

## Writing a post from Obsidian

Put a note in the vault's `Blogs` folder and sync to S3. It appears on the site within a minute or two, with no deploy.

- The file name becomes the address and the title.
- To hold a note back, add `draft: true` at the top, start its name with `_`, or keep it in `Blogs/Drafts`.
- Everything else at the top is optional:

  ```
  ---
  title: A better title
  date: 2026-12-26
  summary: One line for the list and link previews
  tags: [AI, Home Lab]
  drawing: home-lab
  ---
  ```

- `drawing` picks the pixel drawing (names are in `GLYPHS`, `src/field/formations.ts`). Without it, the post gets its first letter as a framed initial.
- A `tally` code block draws counts as squares, one per thing counted. `#` is a heading and `>` a caption:

  ````
  ```tally
  # Harmful calls let through
  In plain sight | Rules 0/12 | Gemma 4/12
  > One square per call
  ```
  ````

- Pasted images work. `%% comments %%` are removed. Links to notes that aren't published turn into plain words.

Posts in `content/posts` also work. A vault note with the same file name replaces them.

## Settings

| Variable | What it is |
| --- | --- |
| `BLOG_BUCKET` | S3 bucket the vault syncs to. Without it, only `content/posts` is used |
| `BLOG_REGION` | Its region |
| `BLOG_ROLE_ARN` | AWS role Vercel uses to read it. Not needed locally, where the AWS CLI login is used |

`public/field.bin` holds the fire records and coastlines. Rebuild it with `scripts/export-field-data.py`.
