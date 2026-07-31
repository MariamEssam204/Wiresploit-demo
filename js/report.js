// ===== THEME TOGGLE =====
(function() {
    const themeBtn = document.getElementById('themeToggle');
    if (!themeBtn) return;

    let isDark = false;

    function toggleTheme() {
        isDark = !isDark;
        const html = document.documentElement;
        if (isDark) {
            html.classList.remove('light');
            html.classList.add('dark');
            themeBtn.textContent = 'light_mode';
        } else {
            html.classList.remove('dark');
            html.classList.add('light');
            themeBtn.textContent = 'dark_mode';
        }
        localStorage.setItem('wiresploit-theme', isDark ? 'dark' : 'light');
    }

    // Load saved theme
    const saved = localStorage.getItem('wiresploit-theme');
    if (saved === 'dark') {
        isDark = true;
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
        themeBtn.textContent = 'light_mode';
    }

    themeBtn.addEventListener('click', toggleTheme);
})();

// ===== HEATMAP GRID GENERATION =====
(function() {
    const grid = document.getElementById('heatmapGrid');
    if (!grid) return;

    const colors = ['bg-success-live', 'bg-primary', 'bg-error', 'bg-primary', 'bg-error'];
    const hatchPattern = 'hatched-bg border border-outline-variant/30';

    for (let i = 0; i < 128; i++) {
        const rand = Math.random();
        let colorClass = 'bg-primary';
        let hatchClass = '';

        if (rand > 0.85) {
            colorClass = 'bg-error';
        } else if (rand > 0.4) {
            colorClass = 'bg-success-live';
        } else {
            colorClass = 'bg-primary';
        }

        if (rand > 0.95) {
            hatchClass = hatchPattern;
        }

        const cell = document.createElement('div');
        cell.className = `w-full h-full ${colorClass} ${hatchClass} opacity-90 rounded-sm`;
        cell.title = `Block 0x${(i * 512).toString(16)}`;
        grid.appendChild(cell);
    }
})();

// ===== TABLE ROW INTERACTIONS =====
(function() {
    document.querySelectorAll('tbody tr').forEach(row => {
        row.addEventListener('click', function() {
            console.log('Inspecting data row reference:', this);
            // Visual feedback
            this.style.outline = '2px solid var(--primary)';
            this.style.outlineOffset = '-1px';
            setTimeout(() => {
                this.style.outline = '';
            }, 600);
        });
    });
})();

// ===== EXPORT SVG BUTTON =====
(function() {
    const btn = document.getElementById('exportSvgBtn');
    if (!btn) return;

    btn.addEventListener('click', function() {
        const diagram = this.closest('.report-page').querySelector('.hex-grid');
        if (diagram) {
            // In a real implementation, you'd generate an SVG from the diagram
            console.log('Exporting SVG diagram...');
            alert('SVG export triggered. (Mock implementation)');
        }
    });
})();

// ===== SEARCH INPUT =====
(function() {
    const searchInput = document.querySelector('header input[type="text"]');
    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        if (query.length > 2) {
            console.log('Searching reports for:', query);
            // In a real implementation, filter report sections
            document.querySelectorAll('.report-page').forEach(section => {
                const text = section.textContent.toLowerCase();
                section.style.display = text.includes(query) ? '' : 'none';
            });
        } else if (query.length === 0) {
            document.querySelectorAll('.report-page').forEach(section => {
                section.style.display = '';
            });
        }
    });
})();

// ===== NEW SESSION BUTTON =====
(function() {
    const btn = document.querySelector('.icon-btn .material-symbols-outlined')?.closest('.icon-btn');
    if (btn) {
        btn.addEventListener('click', function() {
            console.log('New Session clicked');
        });
    }
})();

// ===== STOP SESSION BUTTON =====
(function() {
    const btn = document.querySelector('header .flex.items-center.gap-md button:has(.material-symbols-outlined)');
    const stopBtn = document.querySelector('header .flex.items-center.gap-md > button:not(.icon-btn)');
    if (stopBtn) {
        stopBtn.addEventListener('click', function() {
            console.log('Stop Session clicked');
            this.textContent = 'Stopping...';
            setTimeout(() => {
                this.textContent = 'Session Stopped';
                this.style.opacity = '0.5';
            }, 1000);
        });
    }
})();

// ===== SETTINGS BUTTON =====
(function() {
    const settingsBtn = document.querySelector('.flex.items-center.gap-sm .icon-btn:last-child');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', function() {
            console.log('Settings clicked');
        });
    }
})();

// ===== SIDEBAR NAVIGATION =====
(function() {
    document.querySelectorAll('.side-nav nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.side-nav nav a').forEach(l => {
                l.style.backgroundColor = '';
                l.style.color = '';
            });
            this.style.backgroundColor = 'var(--secondary-container)';
            this.style.color = 'var(--primary)';
            console.log('Navigated to:', this.textContent.trim());
        });
    });
})();

// ===== LOGOUT =====
(function() {
    document.querySelectorAll('.side-nav .mt-auto a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Logout clicked');
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'login.html';
            }
        });
    });
})();

// ===== COPY SHA-256 HASH =====
(function() {
    const hashContainer = document.querySelector('.bg-surface-container-low .break-all');
    if (hashContainer) {
        hashContainer.addEventListener('click', async function() {
            const hash = this.textContent.trim();
            try {
                await navigator.clipboard.writeText(hash);
                const original = this.innerHTML;
                this.innerHTML = '<span style="color: var(--success-live);">✓ Copied!</span>';
                setTimeout(() => {
                    this.innerHTML = original;
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        });
        hashContainer.style.cursor = 'pointer';
        hashContainer.title = 'Click to copy SHA-256 hash';
    }
})();

// ===== SIDEBAR TOGGLE FOR MOBILE =====
(function() {
    // Simple mobile toggle - could be enhanced with a hamburger menu
    const headerLeft = document.querySelector('header .flex.items-center.gap-xl');
    const logo = document.querySelector('header .flex.items-center.gap-xl span');

    // Double-click logo to toggle sidebar (hidden feature for demo)
    if (logo) {
        logo.addEventListener('dblclick', function() {
            const sidebar = document.querySelector('.side-nav');
            if (sidebar) {
                const isHidden = sidebar.style.display === 'none';
                sidebar.style.display = isHidden ? 'flex' : 'none';
                console.log('Sidebar toggled');
            }
        });
    }
})();

console.log('WireSploit Report page loaded.');
console.log('Report ID: WS-2024-0512-QX9');