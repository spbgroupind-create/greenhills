export const SECTION_PATHS = {
  home: '/',
  highlights: '/highlights',
  plots: '/plots',
  'master-plan': '/master-plan',
  gallery: '/gallery',
  amen: '/amenities',
  specs: '/specs',
  loc: '/location',
  faqs: '/faqs',
  contact: '/contact',
};

const PATH_TO_SECTION = Object.entries(SECTION_PATHS).reduce((acc, [id, path]) => {
  acc[path] = id;
  return acc;
}, {});

export function getSectionIdFromLocation() {
  const hashId = window.location.hash.replace(/^#/, '');
  if (hashId && SECTION_PATHS[hashId]) {
    window.history.replaceState(null, '', SECTION_PATHS[hashId]);
    return hashId;
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_SECTION[normalizedPath] || null;
}

export function scrollToSection(sectionId, updateHistory = true) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (updateHistory) {
    const cleanPath = SECTION_PATHS[sectionId] || '/';
    if (window.location.pathname !== cleanPath || window.location.hash) {
      window.history.pushState(null, '', cleanPath);
    }
  }
}

export function navigateToSection(event, sectionId) {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
    return;
  }
  event?.preventDefault();
  scrollToSection(sectionId, true);
}
