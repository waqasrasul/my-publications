# Upload instructions (my-publications)

1. Unzip this bundle at the root of your local `my-publications` clone (it adds/replaces `index.html`, `assets/` and the `papers/<slug>/` folders).
2. The old placeholder `papers/<slug>/index.html` files for 01–04 are replaced by the full papers. Existing `code/` folders are not touched.
3. `git add -A && git commit -m "Publish converted papers, slides, shared template and admin editor" && git push`

New pages: 01, 01s (slides), 02, 02s (slides), 02b, 03, 04, 10 (tsunami), 11 (Katrina).
Admin editor: open any paper, click **Admin**, paste a GitHub token (contents: write) and optionally an Anthropic key. Keys stay in the browser tab only.
