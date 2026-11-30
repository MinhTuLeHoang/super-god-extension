import { render } from 'solid-js/web';
import './styles/app.css';
import { AppShell } from './AppShell';

if (new URLSearchParams(window.location.search).get('mode') === 'overlay') {
  document.body.classList.add('overlay-mode');
}

const root = document.getElementById('root');
if (root) {
  render(() => <AppShell />, root);
}
