// Opens on the maze. The Tokyo drive is a separate world and is only loaded when asked for.
import { start, stop } from './maze.js';
const tokyo = document.getElementById('mztokyo'); let gone = false;
tokyo.onclick = async () => { if (gone) return; gone = true; stop(); document.getElementById('view').hidden = false; document.getElementById('title').hidden = false; await import('./main.js'); };
document.getElementById('tomaze').onclick = () => location.reload();
start().catch(e => { console.error(e); document.getElementById('mzgo').querySelector('span').textContent = 'Could not start: ' + e.message; });
