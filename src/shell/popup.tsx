import { render } from 'solid-js/web';
import './styles/app.css';
import { AppShell } from './AppShell';

const t0 = performance.now();

if (new URLSearchParams(window.location.search).get('mode') === 'overlay') {
  document.body.classList.add('overlay-mode');
}

const root = document.getElementById('root');
if (root) {
  render(() => <AppShell />, root);
  console.info(`[Super God][perf] popup shell rendered in ${(performance.now() - t0).toFixed(1)} ms`);
}
