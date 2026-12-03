/**
 * Smoothly scrolls to an element by ID without changing window.location.hash,
 * preventing React Router's HashRouter from treating in-page anchors as 404 routes.
 */
export function scrollToSection(e, sectionId) {
  if (e && typeof e.preventDefault === 'function') {
    e.preventDefault();
  }
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
