// ===== THEME TOGGLE =====
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function applyTheme(mode) {
    if (mode === 'light') {
        root.classList.add('light');
        themeBtn.querySelector('.material-symbols-outlined').textContent = 'light_mode';
    } else {
        root.classList.remove('light');
        themeBtn.querySelector('.material-symbols-outlined').textContent = 'dark_mode';
    }
    localStorage.setItem('wiresploit-theme', mode);
}

const saved = localStorage.getItem('wiresploit-theme') || 'dark';
applyTheme(saved);

themeBtn.addEventListener('click', () => {
    const isLight = root.classList.contains('light');
    applyTheme(isLight ? 'dark' : 'light');
});

// ===== ENDIAN TOGGLE (Data Inspector) =====
document.querySelectorAll('.endian-toggle').forEach(toggle => {
    const btns = toggle.querySelectorAll('.endian-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});

// ===== STRUCTURE TABS =====
document.querySelectorAll('.structures-tabs').forEach(tabGroup => {
    const tabs = tabGroup.querySelectorAll('.structures-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
});

// ===== STRUCTURE ITEM EXPAND/COLLAPSE =====
document.querySelectorAll('.structure-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.closest('.structure-item');
        if (item) {
            item.classList.toggle('expanded');
            item.classList.toggle('collapsed');
            const icon = header.querySelector('.material-symbols-outlined:first-child');
            if (icon) {
                icon.textContent = item.classList.contains('expanded') ? 'expand_more' : 'chevron_right';
            }
            const fields = item.querySelector('.structure-fields');
            if (fields) {
                fields.style.display = item.classList.contains('expanded') ? 'flex' : 'none';
            }
        }
    });
});

// Initialize: expand first item, collapse others
document.querySelectorAll('.structure-item').forEach((item, index) => {
    if (index === 0) {
        item.classList.add('expanded');
        item.classList.remove('collapsed');
        const fields = item.querySelector('.structure-fields');
        if (fields) fields.style.display = 'flex';
        const icon = item.querySelector('.structure-header .material-symbols-outlined:first-child');
        if (icon) icon.textContent = 'expand_more';
    } else {
        item.classList.add('collapsed');
        item.classList.remove('expanded');
        const fields = item.querySelector('.structure-fields');
        if (fields) fields.style.display = 'none';
        const icon = item.querySelector('.structure-header .material-symbols-outlined:first-child');
        if (icon) icon.textContent = 'chevron_right';
    }
});

// ===== TOOLBAR ACTION BUTTONS =====
document.querySelectorAll('.toolbar-actions .action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.toolbar-actions .action-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const action = btn.textContent.trim();
        console.log(`Action triggered: ${action}`);
    });
});

// ===== COMPARE SESSION BUTTON =====
document.querySelector('.compare-btn')?.addEventListener('click', () => {
    console.log('Compare Session clicked');
});

// ===== NEW SESSION BUTTON =====
document.querySelector('.new-session-btn')?.addEventListener('click', () => {
    console.log('New Session clicked');
});

// ===== STOP SESSION BUTTON =====
document.querySelector('.stop-btn')?.addEventListener('click', () => {
    console.log('Stop Session clicked');
});

// ===== SNAPSHOT BUTTON =====
document.querySelector('.snapshot-btn')?.addEventListener('click', () => {
    console.log('Snapshot button clicked');
});

// ===== LOG TABLE ROW CLICK =====
document.querySelectorAll('.log-table tbody tr').forEach(row => {
    row.addEventListener('click', () => {
        document.querySelectorAll('.log-table tbody tr').forEach(r => r.style.backgroundColor = '');
        row.style.backgroundColor = 'color-mix(in srgb, var(--primary) 5%, transparent)';
        console.log('Log row selected:', row.querySelector('td:first-child')?.textContent);
    });
});

// ===== HEX BODY ROW SELECTION =====
document.querySelectorAll('.hex-line').forEach(line => {
    line.addEventListener('click', () => {
        document.querySelectorAll('.hex-line').forEach(l => {
            l.style.outline = 'none';
        });
        line.style.outline = '1px solid var(--primary)';
        line.style.outlineOffset = '-1px';
        console.log('Hex row selected');
    });
});

// ===== SEARCH INPUT =====
document.querySelector('.topbar-search input')?.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (val.length > 2) {
        console.log('Searching for:', val);
    }
});

// ===== SETTINGS BUTTON =====
document.querySelector('.topbar-right .icon-btn .material-symbols-outlined')?.closest('.icon-btn')?.addEventListener('click', () => {
    console.log('Settings clicked');
});

// ===== AVATAR CLICK =====
document.querySelector('.avatar')?.addEventListener('click', () => {
    console.log('User profile clicked');
});

// ===== LOGOUT LINK =====
document.querySelector('.logout-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Logout clicked');
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Ctrl+F for search focus
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        const searchInput = document.querySelector('.topbar-search input');
        if (searchInput) {
            searchInput.focus();
            searchInput.select();
        }
    }
    // Escape to clear search
    if (e.key === 'Escape') {
        const searchInput = document.querySelector('.topbar-search input');
        if (searchInput && document.activeElement === searchInput) {
            searchInput.blur();
        }
    }
});

console.log('WireSploit Snapshot Detail loaded successfully.');
console.log('Session: FIRMWARE_INTEGRITY_CHECK_04');