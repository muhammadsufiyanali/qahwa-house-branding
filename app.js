/* Qahwa House: palette copy interaction */
const COLORS = [
    ['Courtyard Green', '#1F3D2B', '#FBF6EE', 'Primary · backgrounds & logo'],
    ['Terracotta', '#C2643B', '#FBF6EE', 'Accent · highlights & icon'],
    ['Desert Sand', '#E9DCC4', '#3B2418', 'Secondary surfaces'],
    ['Espresso', '#3B2418', '#FBF6EE', 'Text & details'],
    ['Saffron Gold', '#D9A441', '#3B2418', 'Packaging accents']
];
const pal = document.getElementById('palette');
pal.innerHTML = COLORS.map(([n, hex, fg, use]) => `<button class="swatch" style="background:${hex};color:${fg}" data-hex="${hex}"><strong>${n}</strong><small>${hex}<br>${use}</small></button>`).join('');
let t;
pal.addEventListener('click', e => {
    const s = e.target.closest('.swatch'); if (!s) return;
    const hex = s.dataset.hex, toast = document.getElementById('toast');
    (navigator.clipboard ? navigator.clipboard.writeText(hex) : Promise.reject()).catch(() => {}).finally(() => {
        toast.textContent = `${hex} copied to clipboard`; toast.classList.add('show');
        clearTimeout(t); t = setTimeout(() => toast.classList.remove('show'), 1600);
    });
});
