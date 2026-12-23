import { render } from 'solid-js/web';
import { appendDebugLog } from '@/platform/debugLog';
import './styles/app.css';
import { AppShell } from './AppShell';

const t0 = performance.now();

if (new URLSearchParams(window.location.search).get('mode') === 'overlay') {
  document.body.classList.add('overlay-mode');
}

const root = document.getElementById('root');
if (root) {
  render(() => <AppShell />, root);
  const renderMs = Number((performance.now() - t0).toFixed(1));
  const sinceNavMs = Number(performance.now().toFixed(1));
  void appendDebugLog(['popup', 'perf'], `popup shell rendered in ${renderMs} ms`, {
    data: { renderMs, sinceNavMs },
  });
}
