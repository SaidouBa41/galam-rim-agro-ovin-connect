/* Icônes en trait (remplacent les emojis). Usage : <i data-ic="nom"></i> ; hérite la couleur du texte. */
(function(){
var P={
sheep:'<path d="M5.5 15a3 3 0 0 1-.8-5.6 3.3 3.3 0 0 1 5.6-2.1 3.3 3.3 0 0 1 5 1.7A3 3 0 0 1 14.5 15z"/><ellipse cx="19" cy="11" rx="2.2" ry="2.8"/><path d="M7 15v5M13 15v5M18 13.5V19"/>',
cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 7H6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.2c2.7 0 4.5 1.9 4.5 4.8"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
tools:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
bellOff:'<path d="M6 8a6 6 0 0 1 9.5-4.8M18 8c0 4 1.2 6.3 2.2 7.6M3 17s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M2 2l20 20"/>',
chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
list:'<path d="M9 2h6v4H9z"/><path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><path d="M8 12h8M8 16h5"/>',
star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1z"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',
heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
check:'<path d="M20 6L9 17l-5-5"/>',
alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5h4.5"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
tag:'<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.2"/>'
};
function svg(n){return '<svg class="ri" viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||'')+'</svg>'}
window.rimIcon=function(n){return '<i data-ic="'+n+'"></i>'};
function hydrate(root){
 var l=(root.querySelectorAll?root.querySelectorAll('i[data-ic]:not([data-ok])'):[]);
 for(var i=0;i<l.length;i++){l[i].innerHTML=svg(l[i].getAttribute('data-ic'));l[i].setAttribute('data-ok','1')}
 if(root.matches&&root.matches('i[data-ic]:not([data-ok])')){root.innerHTML=svg(root.getAttribute('data-ic'));root.setAttribute('data-ok','1')}
}
var st=document.createElement('style');
st.textContent='i[data-ic]{display:inline-flex;vertical-align:-.2em;margin-inline-end:.55em;font-style:normal;line-height:1}i[data-ic]:only-child{margin:0}.ri{width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}';
document.head.appendChild(st);
hydrate(document);
document.addEventListener('DOMContentLoaded',function(){hydrate(document)});
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)hydrate(n)})})}).observe(document.documentElement,{childList:true,subtree:true});
})();
