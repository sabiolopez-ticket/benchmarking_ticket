(() => {
  const section = document.getElementById('abordagens-de-design');
  const tablist = section.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const dialog = section.querySelector('dialog');
  const title = dialog.querySelector('h3');
  const note = dialog.querySelector('.design-evidence-note');
  const source = dialog.querySelector('.design-evidence-source');
  const link = dialog.querySelector('a');

  function selectTab(index, moveFocus = false) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    if (moveFocus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      const navigation = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(navigation, event.key)) return;
      event.preventDefault();
      selectTab(navigation[event.key], true);
    });
  });

  section.addEventListener('click', event => {
    const button = event.target.closest('.design-company');
    if (!button) return;
    const data = button.dataset;
    title.textContent = data.designCompany;
    note.textContent = data.designNote;
    source.textContent = data.designSource;
    link.hidden = !data.designUrl;
    if (data.designUrl) link.href = data.designUrl;
    else link.removeAttribute('href');
    dialog.showModal();
  });

  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
  });
  window.addEventListener('hashchange', () => {
    if (dialog.open) dialog.close();
  });
})();
