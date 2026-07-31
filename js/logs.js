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

// ===== ROW SELECTION =====
document.querySelectorAll('#logTableBody tr').forEach(row => {
    row.addEventListener('click', () => {
        // Remove selected class from all rows
        document.querySelectorAll('#logTableBody tr').forEach(r => r.classList.remove('selected'));
        // Add selected to clicked row
        row.classList.add('selected');

        // Update detail drawer with row data (mock example)
        const cells = row.querySelectorAll('td');
        const timestamp = cells[0]?.textContent?.trim() || 'N/A';
        const errorMsg = cells[3]?.textContent?.trim() || 'No details';
        const severity = cells[4]?.textContent?.trim() || 'INFO';

        // Update drawer content (simple example)
        const drawerCritical = document.querySelector('.drawer-critical h4');
        const drawerTimestamp = document.querySelector('.drawer-field .mono');
        if (drawerCritical) drawerCritical.textContent = errorMsg;
        if (drawerTimestamp) drawerTimestamp.textContent = timestamp;

        // Update severity badge in drawer
        const severityBadge = document.querySelector('.drawer-critical div span:first-child');
        if (severityBadge) severityBadge.textContent = severity;

        console.log(`Row selected: ${timestamp} - ${errorMsg}`);
    });
});

// ===== CLOSE DRAWER BUTTON =====
document.querySelector('.drawer-header .icon-btn')?.addEventListener('click', () => {
    const drawer = document.querySelector('.detail-drawer');
    if (drawer) {
        drawer.style.display = drawer.style.display === 'none' ? 'flex' : 'none';
    }
});

// ===== COPY JSON BUTTON =====
document.querySelector('.copy-btn')?.addEventListener('click', async () => {
    const pre = document.querySelector('.json-block pre');
    if (pre) {
        try {
            await navigator.clipboard.writeText(pre.textContent);
            const btn = document.querySelector('.copy-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined">check</span> Copied!';
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    }
});

// ===== EXPORT LOGS BUTTON =====
document.querySelector('.export-btn')?.addEventListener('click', () => {
    console.log('Export logs clicked');
    alert('Exporting logs... (mock)');
});

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        console.log(`Filter clicked: ${btn.textContent.trim()}`);
        // Toggle active state (example)
        btn.style.borderColor = 'var(--primary)';
        setTimeout(() => {
            btn.style.borderColor = '';
        }, 300);
    });
});

// ===== TIME WINDOW SELECTOR =====
document.querySelector('.time-window-selector')?.addEventListener('click', () => {
    console.log('Time window selector clicked');
    alert('Open date picker (mock)');
});

// ===== RELATED SESSION LINK =====
document.querySelector('.related-session')?.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Navigate to related session');
});

// ===== FALSE POSITIVE BUTTON =====
document.querySelector('.false-positive-btn')?.addEventListener('click', () => {
    console.log('Mark as false positive');
    alert('Marked as false positive (mock)');
});

// ===== ISOLATE NODE BUTTON =====
document.querySelector('.isolate-btn')?.addEventListener('click', () => {
    console.log('Isolate Node');
    alert('Isolating Node-04... (mock)');
});

// ===== SEARCH INPUT (main topbar) =====
document.querySelector('.topbar-search input')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length > 2) {
        console.log(`Searching for: ${query}`);
        // Simple row filtering (mock)
        document.querySelectorAll('#logTableBody tr').forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });
    } else if (query.length === 0) {
        document.querySelectorAll('#logTableBody tr').forEach(row => {
            row.style.display = '';
        });
    }
});

// ===== TOOLBAR SEARCH INPUT =====
document.querySelector('.toolbar-search input')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    console.log(`Toolbar search: ${query}`);
});

console.log('WireSploit Logs page loaded.');