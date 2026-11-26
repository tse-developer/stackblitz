// sync test – safe to delete
// Import stylesheets
import './style.css';

// Write Javascript code!
const appDiv = document.getElementById('app');
appDiv.innerHTML = `<div class="content">Initializing...</div>`;

window.parent?.parent?.postMessage({ type: 'REQUEST_STACKBLITZ_UPDATE' }, '*');
