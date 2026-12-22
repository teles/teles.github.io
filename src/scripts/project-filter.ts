/**
 * The filter on /projects/. It works three ways with the same code:
 * typing in the form, opening a link such as /projects/?kind=App, and an AI
 * agent calling the form as a WebMCP tool (see the tool* attributes on it).
 */
type AgentSubmit = SubmitEvent & { agentInvoked?: boolean; respondWith?: (answer: Promise<unknown>) => void };

const form = document.querySelector<HTMLFormElement>('[data-project-filter]');
if (form) {
  const tiles = [...document.querySelectorAll<HTMLElement>('[data-project]')];
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  const kindField = form.elements.namedItem('kind') as HTMLSelectElement;
  const queryField = form.elements.namedItem('q') as HTMLInputElement;

  const apply = () => {
    const kind = kindField.value;
    const needle = queryField.value.trim().toLowerCase();
    const shown: string[] = [];
    for (const tile of tiles) {
      const match = (!kind || tile.dataset.kind === kind) && (!needle || (tile.dataset.search ?? '').includes(needle));
      tile.hidden = !match;
      if (match) shown.push(tile.dataset.title ?? '');
    }
    if (status) {
      status.textContent =
        shown.length === tiles.length ? `${tiles.length} projects` : `${shown.length} of ${tiles.length} projects`;
    }
    const params = new URLSearchParams();
    if (kind) params.set('kind', kind);
    if (needle) params.set('q', queryField.value.trim());
    const query = params.toString();
    history.replaceState(null, '', query ? `?${query}` : location.pathname);
    return shown;
  };

  const params = new URLSearchParams(location.search);
  kindField.value = params.get('kind') ?? '';
  queryField.value = params.get('q') ?? '';
  apply();

  form.addEventListener('input', apply);
  form.addEventListener('submit', (event: AgentSubmit) => {
    event.preventDefault();
    const shown = apply();
    if (event.agentInvoked && event.respondWith) {
      event.respondWith(
        Promise.resolve(
          shown.length ? `Showing ${shown.length} projects: ${shown.join(', ')}.` : 'No project matches that filter.',
        ),
      );
    }
  });
}
