import { render } from 'solid-js/web';
import './styles/app.css';
import { AppShell } from './AppShell';

const root = document.getElementById('root');
if (root) {
  render(() => <AppShell />, root);
}
