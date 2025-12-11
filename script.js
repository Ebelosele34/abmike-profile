// Utility: reveal an element (and scroll into view) while setting ARIA attributes
function revealPanel(panel){
if(!panel) return;
panel.hidden = false;
panel.setAttribute('aria-hidden','false');
panel.scrollIntoView({behavior:'smooth',block:'center'});
}


function hidePanel(panel){
if(!panel) return;
panel.hidden = true;
panel.setAttribute('aria-hidden','true');
}


document.addEventListener('DOMContentLoaded', function(){
// set year
const y = new Date().getFullYear();
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = y;


// handle show buttons that reveal an associated detail panel
document.querySelectorAll('.show-btn, .show-btn, .btn').forEach(function(btn){
btn.addEventListener('click', function(e){
const targetSelector = btn.getAttribute('data-target');
if(!targetSelector) return;


// resolve target element (allow both #id and plain id values)
const selector = targetSelector.startsWith('#') ? targetSelector : '#' + targetSelector;
const target = document.querySelector(selector);
if(!target) return;


// hide any other open detail panels inside the same section for clarity
const parentSection = target.closest('section') || document;
parentSection.querySelectorAll('.detail-panel').forEach(function(p){
if(p !== target) hidePanel(p);
});


// toggle the requested panel
if(target.hidden){
revealPanel(target);
btn.setAttribute('aria-expanded','true');
} else {
hidePanel(target);
btn.setAttribute('aria-expanded','false');
}
});
});


// keyboard accessibility: allow Enter/Space to trigger buttons that are not native buttons
document.querySelectorAll('[role="button"]').forEach(function(el){
el.addEventListener('keydown', function(e){
if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
});
});


});