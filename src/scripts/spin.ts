/** The line-up game. Markup and data come from SpinGame.astro. */
type Item = { name: string; href: string };
type State = { phase: 'idle' | 'spinning' | 'done'; started: number; next: number; at: number[] };

const BANDS = [
  { duration: 4500, direction: 1 },
  { duration: 3500, direction: -1 },
  { duration: 2750, direction: 1 },
];

const root = document.querySelector<HTMLElement>('[data-spin]');
if (root) {
  const items: Item[] = JSON.parse(root.dataset.items ?? '[]');
  const count = items.length;
  const tracks = [...root.querySelectorAll<HTMLElement>('.spin-track')];
  const status = root.querySelector<HTMLElement>('[data-spin-status]')!;
  const act = root.querySelector<HTMLButtonElement>('[data-spin-act]')!;
  const win = root.querySelector<HTMLAnchorElement>('[data-spin-win]')!;
  const winName = root.querySelector<HTMLElement>('[data-spin-win-name]')!;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  let state: State = { phase: 'idle', started: 0, next: 0, at: JSON.parse(root.dataset.start ?? '[1,1,1]') };

  const shift = (position: number) => `translateX(${(15 - 70 * position).toFixed(2)}%)`;
  const random = () => 1 + Math.floor(Math.random() * count);

  /** Where strip `index` is right now, in cells. Mirrors the CSS animation. */
  function positionOf(index: number, now: number) {
    const band = BANDS[index];
    let fraction = ((now - state.started) / band.duration) % 1;
    if (!(fraction >= 0)) fraction = 0;
    return band.direction > 0 ? 1 + count * fraction : count + 1 - count * fraction;
  }

  function park(index: number, position: number, animate: boolean) {
    const track = tracks[index];
    track.style.animation = 'none';
    track.style.transition = animate ? 'transform 260ms ease-out' : 'none';
    track.style.transform = shift(position);
  }

  function render() {
    const ids = state.at.map((position) => (position - 1) % count);
    const done = state.phase === 'done';
    const won = done && ids[0] === ids[1] && ids[1] === ids[2];
    const two = done && !won && (ids[0] === ids[1] || ids[1] === ids[2] || ids[0] === ids[2]);
    if (state.phase === 'spinning') {
      status.textContent = `Stop strip ${state.next + 1} of 3.`;
      act.textContent = `Stop strip ${state.next + 1}`;
    } else if (done) {
      act.textContent = 'Spin again';
      status.textContent = won
        ? `You picked up ${items[ids[0]].name}. That one is real.`
        : two
          ? 'Two out of three. So close.'
          : 'That project does not exist. Yet.';
    }
    win.hidden = !won;
    if (won) {
      win.href = items[ids[0]].href;
      winName.textContent = items[ids[0]].name;
    }
  }

  function spin() {
    if (calm.matches) {
      // No motion: draw the result straight away.
      const first = random();
      const lucky = Math.random() < 0.34;
      state = { phase: 'done', started: 0, next: 3, at: lucky ? [first, first, first] : [first, random(), random()] };
      state.at.forEach((position, index) => park(index, position, false));
      render();
      return;
    }
    state = { phase: 'spinning', started: performance.now(), next: 0, at: [1, 1, 1] };
    tracks.forEach((track, index) => {
      const band = BANDS[index];
      track.style.transition = 'none';
      track.style.transform = shift(1);
      track.style.animation = `spin-slide ${band.duration}ms linear infinite ${band.direction > 0 ? 'normal' : 'reverse'}`;
    });
    render();
  }

  function stop(index: number, now = performance.now()) {
    const exact = positionOf(index, now);
    const position = Math.round(exact);
    // Freeze the strip where it is, then let it settle on the nearest cell.
    park(index, exact, false);
    void tracks[index].offsetWidth;
    park(index, position, true);
    const at = state.at.slice();
    at[index] = position;
    state = { phase: index >= 2 ? 'done' : 'spinning', started: state.started, next: index + 1, at };
    render();
  }

  act.addEventListener('click', () => {
    if (state.phase === 'spinning') stop(state.next);
    else spin();
  });

  // If the visitor turns on reduced motion mid-game, stop everything where it is.
  calm.addEventListener('change', () => {
    if (!calm.matches || state.phase !== 'spinning') return;
    const now = performance.now();
    for (let index = state.next; index < 3; index++) stop(index, now);
  });
}
