# PG Star

A small site for stories and drawings. It is plain HTML and CSS with no build step.

- `index.html`: home page
- `stories.html`: one `<article>` per story
- `drawings.html`: one `<figure>` per picture

Text marked `class="todo"` and boxes marked `class="empty"` are placeholders.

## Add a picture

1. Put the picture file in a folder named `images`.
2. In `drawings.html`, replace a placeholder `<figure>` with:

   ```html
   <figure><img src="images/my-picture.jpg" alt="What the picture shows"><figcaption>Drawing title</figcaption></figure>
   ```

This site and this repository are public. Leave out real names, schools, places and contact details, and check that signatures or writing in a picture don't show them. A photo of a drawing can carry the location where it was taken, so use a scan or a screenshot of the photo instead.

The fonts in `fonts` are used under the SIL Open Font License, included beside them.
