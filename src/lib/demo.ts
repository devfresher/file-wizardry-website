import { demoScenarios, demoStorages } from '../config/home-demo';
import { initTabs } from './tabs';

export const initDemo = (): void => {
  const root = document.querySelector<HTMLElement>('[data-demo]');
  if (!root) return;
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const scenarioButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-scenario]')];
  const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const file = find('[data-file]');
  const status = find('[data-status]');
  const output = find('[data-output]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let storage = demoStorages[0];
  let scenario = demoScenarios[0];
  let timers: number[] = [];

  const detail = (index: number) =>
    index === 3 && scenario.failAt === undefined ? `Stored in ${storage.destination}` : scenario.steps[index];

  const stateOf = (index: number) => {
    if (scenario.failAt === undefined || index < scenario.failAt) return 'done';
    return index === scenario.failAt ? 'fail' : 'skip';
  };

  const showResult = () => {
    const { error } = scenario;
    status.textContent = error ? `${error.status} ${error.errorCode}` : '200 OK';
    status.className = `mb-1.5 ${error ? 'text-danger' : 'text-success'}`;
    const body = error
      ? { error: error.message, errorCode: error.errorCode }
      : Object.fromEntries(storage.result.map(([key, value]) => [key, key === 'bytes' ? Number(value) : value]));
    output.textContent = JSON.stringify(body, null, 2);
  };

  const render = (animate: boolean) => {
    timers.forEach(clearTimeout);
    timers = [];
    file.textContent = scenario.file;
    steps.forEach((step, index) => {
      step.querySelector('[data-detail]')!.textContent = detail(index);
      step.dataset.state = animate ? 'idle' : stateOf(index);
    });
    if (!animate) return showResult();
    status.textContent = 'Uploading…';
    status.className = 'mb-1.5 text-muted';
    output.textContent = '';
    steps.forEach((step, index) => {
      timers.push(window.setTimeout(() => (step.dataset.state = stateOf(index)), 180 * (index + 1)));
    });
    timers.push(window.setTimeout(showResult, 180 * (steps.length + 1)));
  };

  initTabs(root, (tab) => {
    storage = demoStorages.find(({ id }) => id === tab.dataset.storage)!;
    render(false);
  });

  scenarioButtons.forEach((button) =>
    button.addEventListener('click', () => {
      scenarioButtons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      scenario = demoScenarios.find(({ id }) => id === button.dataset.scenario)!;
      render(!reduced.matches);
    }),
  );

  render(false);
};
