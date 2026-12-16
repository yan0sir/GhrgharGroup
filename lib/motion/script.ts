/**
 * Inline <head> script: marks <html> with `motion` before first paint so
 * animated elements start hidden (see globals.css). Skipped for reduced
 * motion. If MotionRoot hasn't started after 4s (script error, slow chunk),
 * the class is removed so nothing stays hidden.
 */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){if(!window.__motionReady)d.classList.remove('motion')},4000)}}catch(e){}})();`;
