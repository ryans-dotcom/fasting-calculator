// Start-up: is this machine able to run the game, and how hard can it be pushed?
import { Game } from './game.js';

const fail = (t) => { const p = document.getElementById('boot-text'); p.className = 'stop'; p.textContent = t; const b = document.querySelector('#boot .bar'); if (b) b.hidden = true; };

function probe() {
  const c = document.createElement('canvas'), gl = c.getContext('webgl2'); if (!gl) return { why: 'Swell needs WebGL 2, which this browser or graphics driver does not offer. A current version of Chrome, Edge, Firefox or Safari should work.' };
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return { why: 'This graphics chip cannot draw to floating-point textures, which the water needs.' };
  const x = gl.getExtension('WEBGL_debug_renderer_info'), name = String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)), soft = /swiftshader|llvmpipe|software|basic render/i.test(name), phone = matchMedia('(pointer:coarse)').matches; gl.getExtension('WEBGL_lose_context')?.loseContext();
  let tier = phone ? 'medium' : 'high'; if (soft || /mali-4|mali-t|adreno \(tm\) [345]|powervr|hd graphics [2-6]\d\d\b/i.test(name)) tier = 'low'; else if (!phone && /intel|uhd|iris|hd graphics|radeon\(tm\) graphics|vega/i.test(name)) tier = 'medium'; else if (/rtx|radeon rx [67-9]|apple m\d (pro|max|ultra)/i.test(name)) tier = 'ultra';
  try { const t = localStorage.getItem('swell.tier'); if (t && ['low', 'medium', 'high', 'ultra'].includes(t)) tier = t; } catch { /* private mode */ }
  return { tier, soft, name };
}

async function run() {
  const p = probe(); if (p.why) return fail(p.why); const q = new URLSearchParams(location.search);
  try { const g = new Game(q.get('tier') || p.tier); g.soft = p.soft; window.swell = g; await g.start(); } catch (e) { console.error(e); fail('Something went wrong while starting the game. Reloading the page usually helps.'); }
}
run();
