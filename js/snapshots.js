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
document.querySelectorAll('.data-row').forEach(row => {
    row.addEventListener('click', (e) => {
        // Don't select if clicking a button
        if (e.target.closest('button')) return;

        document.querySelectorAll('.data-row').forEach(r => {
            r.style.borderLeft = '4px solid transparent';
            r.style.backgroundColor = '';
            r.classList.remove('selected');
        });
        row.style.borderLeft = '4px solid var(--primary)';
        row.style.backgroundColor = 'color-mix(in srgb, var(--primary) 10%, transparent)';
        row.classList.add('selected');
    });
});

// ===== SEARCH FILTER =====
const searchInput = document.getElementById('librarySearch');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        document.querySelectorAll('.data-row').forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(val) ? '' : 'none';
        });
    });
}

// ===== PAGINATION =====
document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) return;
        document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        // Here you would typically fetch new page data
    });
});

// ===== DATE FILTER =====
document.querySelector('.date-filter select')?.addEventListener('change', (e) => {
    console.log('Date filter changed to:', e.target.value);
    // Here you would typically re-fetch data
});

// ===== REFRESH BUTTON =====
document.querySelector('.filter-controls .icon-btn:last-child')?.addEventListener('click', () => {
    console.log('Refreshing data...');
    // Here you would typically re-fetch data
});

// ===== SORT BUTTON =====
document.querySelector('.filter-controls .icon-btn:first-child')?.addEventListener('click', () => {
    console.log('Sorting data...');
    // Here you would typically toggle sort order
});

// ===== ACTION BUTTONS (Open / Export) =====
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.textContent.trim();
        const row = btn.closest('tr');
        const title = row?.querySelector('.mono')?.textContent || 'Unknown';
        console.log(`${action} clicked for: ${title}`);
        // Here you would trigger the appropriate action
        if (action === 'Open') {
            // Navigate to snapshot detail
            alert(`Opening snapshot: ${title}`);
        } else if (action === 'Export') {
            // Export snapshot data
            alert(`Exporting snapshot: ${title}`);
        }
    });
});

// ===== PAGE NAVIGATION =====
document.querySelectorAll('.page-nav').forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.disabled) return;
        const direction = btn.textContent.includes('Next') ? 'next' : 'prev';
        console.log(`Navigating ${direction} page`);
        // Here you would typically load the next/previous page
    });
});

// ===== STATS CARD - MOCK DYNAMIC UPDATE =====
// Simulates live data updates
setInterval(() => {
    const storageValue = document.querySelector('.stat-value span:first-child');
    if (storageValue) {
        const current = parseFloat(storageValue.textContent);
        const delta = (Math.random() - 0.5) * 0.1;
        storageValue.textContent = (current + delta).toFixed(1) + ' GB';
    }
}, 5000);