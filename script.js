(() => {
  'use strict';
  const dialog = document.getElementById('project-dialog');
  const detail = document.getElementById('project-detail');
  const projects = ['guerdon', 'vestige', 'steel', 'artifactoria'];
  const titles = ['Guerdon & Glory', 'Vestige', 'Steel Horizons', 'Artifactoria'];
  let activeProject = null;
  let returnFocus = null;
  const originalTitle = document.title;
  const pauseVideos = () => detail.querySelectorAll('video').forEach(video => video.pause());
  function openProject(id, updateHistory = true) {
    const template = document.getElementById(`detail-${id}`);
    if (!template) return;
    if (!dialog.open) returnFocus = document.activeElement;
    pauseVideos();
    detail.replaceChildren(template.content.cloneNode(true));
    const index = projects.indexOf(id);
    const nextIndex = (index + 1) % projects.length;
    const next = document.createElement('div');
    next.className = 'detail-next';
    const label = document.createElement('span');
    label.textContent = 'NEXT PROJECT';
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.project = projects[nextIndex];
    button.textContent = `${titles[nextIndex]} ↗`;
    next.append(label, button);
    detail.querySelector('article').append(next);
    activeProject = id;
    document.body.classList.add('modal-open');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.title = `${titles[index]} — Corina Torres`;
    if (updateHistory && location.hash !== `#project-${id}`) {
      history.pushState({ project: id }, '', `#project-${id}`);
    }
    dialog.querySelector('.close-dialog').focus({ preventScroll: true });
  }
  function closeProject(updateHistory = true) {
    pauseVideos();
    if (dialog.open) dialog.close();
    document.body.classList.remove('modal-open');
    activeProject = null;
    document.title = originalTitle;
    if (updateHistory && location.hash.startsWith('#project-')) {
      history.replaceState(null, '', '#work');
    }
    if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
  }
  function syncFromLocation() {
    const match = location.hash.match(/^#project-(guerdon|vestige|steel|artifactoria)$/);
    if (match) {
      if (activeProject !== match[1]) openProject(match[1], false);
    } else if (dialog.open) closeProject(false);
  }
  document.addEventListener('click', event => {
    const projectLink = event.target.closest('[data-project]');
    if (!projectLink || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openProject(projectLink.dataset.project);
  });
  dialog.querySelector('.close-dialog').addEventListener('click', () => closeProject());
  document.getElementById('dialog-home').addEventListener('click', event => {
    event.preventDefault();
    closeProject();
    document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) closeProject();
  });
  window.addEventListener('hashchange', syncFromLocation);
  window.addEventListener('popstate', syncFromLocation);
  syncFromLocation();
})();
