# PG Star

A small site for stories and drawings. It is plain HTML and CSS with no build step.

- `index.html`: home page
- `stories.html`: one `<article>` per story
- `drawings.html`: one `<figure>` per picture

The "Last updated" date in the footer changes by itself each time the site is published (`updated.js`).

Text marked `class="todo"` is a placeholder.

## Add a picture

1. Put the picture file in a folder named `images`.
2. In `drawings.html`, copy one of the `<figure>` blocks and change the file name, size, title and description. Put the newest picture first. Its class sets the frame color: `gold`, `teal` or `rose`.
3. To show it on the home page too, change one of the three pictures in `index.html`.

This site and this repository are public. Leave out real names, schools, places and contact details, and check that signatures or writing in a picture don't show them. A photo of a drawing can carry the location where it was taken, so use a scan or a screenshot of the photo instead.

The fonts in `fonts` are used under the SIL Open Font License, included beside them.
