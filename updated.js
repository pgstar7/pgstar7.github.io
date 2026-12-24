// GitHub Pages stamps every page with the time the site was last published.
// The date written in the HTML shows if this script can't run.
{
  const date = new Date(document.lastModified);
  document.querySelector('footer time').textContent =
    date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
