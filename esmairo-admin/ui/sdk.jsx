import { render } from 'preact';
import { useErrorBoundary } from 'preact/hooks';
import { Failure } from './common.jsx';
import { applyTheme } from './theme.js';
import './base.css';

function Boundary({ children }) {
  const [error, reset] = useErrorBoundary();
  return error ? <Failure error="رابط این تب با خطا روبه‌رو شد." retry={reset}/> : children;
}

// A module runs with an opaque browser origin, no storage and no network. The private
// port is transferred once to the shell; the module never receives a credential.
export function start(Panel) {
  const { port1, port2 } = new MessageChannel();
  const waiting = new Map();
  let next = 0;
  function request(kind, data) {
    const id = ++next;
    return new Promise((resolve, reject) => {
      waiting.set(id, { resolve, reject });
      port1.postMessage({ kind, id, ...data });
    });
  }
  const client = Object.freeze({
    call: (action, input = {}) => request('call', { action, input }),
    copy: text => request('copy', { text }),
    toast: text => port1.postMessage({ kind: 'toast', text }),
    appearance: () => port1.postMessage({ kind: 'appearance' }),
    logout: () => port1.postMessage({ kind: 'logout' }),
  });
  port1.onmessage = ({ data }) => {
    if (data.kind === 'theme') {
      applyTheme(data.theme);
      if (data.app) render(<Boundary><Panel app={data.app} client={client}/></Boundary>, document.getElementById('root'));
      return;
    }
    const task = waiting.get(data.id);
    if (!task) return;
    waiting.delete(data.id);
    if (data.error) task.reject(Object.assign(new Error(data.error), { code: data.code }));
    else task.resolve(data.result);
  };
  window.parent.postMessage({ type: 'esmairo:init', nonce: location.hash.slice(1) }, location.origin, [port2]);
}
