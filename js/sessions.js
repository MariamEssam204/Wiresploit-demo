// ===== SIDEBAR NAVIGATION BUTTONS =====
(function() {
    const navButtons = document.querySelectorAll('aside nav button');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Visual feedback
            this.classList.add('scale-95');
            setTimeout(() => this.classList.remove('scale-95'), 100);

            // Update active state
            navButtons.forEach(b => {
                b.classList.remove('bg-secondary-container', 'text-on-secondary-fixed', 'border-l-4', 'border-primary');
                b.classList.add('text-on-surface-variant');
            });
            this.classList.add('bg-secondary-container', 'text-on-secondary-fixed', 'border-l-4', 'border-primary');
            this.classList.remove('text-on-surface-variant');

            console.log('Navigated to:', this.textContent.trim());
        });
    });
})();

// ===== SEARCH FILTER (Session Name, Hardware ID, Analyst) =====
(function() {
    const searchInput = document.getElementById('sessionSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        const rows = document.querySelectorAll('#sessionTableBody tr');

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });

        // Update visible count in pagination (optional)
        const visible = document.querySelectorAll('#sessionTableBody tr:not([style*="display: none"])').length;
        const total = rows.length;
        const showingSpan = document.querySelector('.text-body-sm .font-semibold:first-child');
        if (showingSpan) {
            showingSpan.textContent = visible > 0 ? `1-${visible}` : '0';
        }
    });
})();

// ===== PAGINATION BUTTONS =====
(function() {
    const paginationBtns = document.querySelectorAll('.px-3.py-1.rounded-lg.border, .px-3.py-1.rounded-lg.bg-primary');
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.disabled) return;
            // Simulate page change
            console.log('Page clicked:', this.textContent.trim());
            // Update active page style
            document.querySelectorAll('.px-3.py-1.rounded-lg.bg-primary').forEach(b => {
                b.classList.remove('bg-primary', 'text-on-primary');
                b.classList.add('border', 'border-outline-variant', 'bg-surface-container-low', 'text-on-surface-variant');
            });
            if (this.classList.contains('bg-primary')) {
                // already active
            } else {
                this.classList.remove('border', 'border-outline-variant', 'bg-surface-container-low', 'text-on-surface-variant');
                this.classList.add('bg-primary', 'text-on-primary');
            }
        });
    });
})();

// ===== EXPORT ALL BUTTON =====
(function() {
    const exportBtn = document.querySelector('button .material-symbols-outlined[data-icon="cloud_download"]')?.closest('button');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            console.log('Export All clicked');
            alert('Exporting all sessions... (mock)');
        });
    }
})();

// ===== REAL-TIME FEED BUTTON =====
(function() {
    const feedBtn = document.querySelector('button .material-symbols-outlined[data-icon="history"]')?.closest('button');
    if (feedBtn) {
        feedBtn.addEventListener('click', function() {
            console.log('Real-time Feed clicked');
            this.textContent = 'Loading...';
            setTimeout(() => {
                this.innerHTML = '<span class="material-symbols-outlined text-[20px]">history</span> Real-time Feed';
                alert('Real-time feed activated (mock)');
            }, 1000);
        });
    }
})();

// ===== FILTER BUTTONS (calendar, hardware, integrity) =====
(function() {
    document.querySelectorAll('.flex.flex-wrap .flex.items-center.gap-2.px-4.py-2.rounded-lg.hover\\:bg-surface-variant').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Filter clicked:', this.textContent.trim());
            // Toggle active state (visual)
            this.classList.toggle('bg-surface-container-high');
        });
    });
})();

// ===== FILTER LIST BUTTON (filter icon) =====
(function() {
    const filterBtn = document.querySelector('.ml-auto.w-10.h-10');
    if (filterBtn) {
        filterBtn.addEventListener('click', function() {
            console.log('Filter list clicked');
            alert('Advanced filter panel (mock)');
        });
    }
})();

// ===== MORE VERT BUTTONS (row actions) =====
(function() {
    document.querySelectorAll('.group-hover\\:opacity-100').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('More options clicked for row:', this.closest('tr').querySelector('.font-semibold')?.textContent || 'unknown');
            alert('Session options menu (mock)');
        });
    });
})();

// ===== ROW CLICK (view session details) =====
(function() {
    document.querySelectorAll('#sessionTableBody tr').forEach(row => {
        row.addEventListener('click', function(e) {
            // Ignore if clicking on the more_vert button
            if (e.target.closest('.group-hover\\:opacity-100')) return;

            const name = this.querySelector('.font-semibold')?.textContent || 'Unknown';
            console.log('Session clicked:', name);
            alert(`Viewing session: ${name} (mock)`);
        });
    });
})();

// ===== STORAGE STATS BAR (optional) =====
// Could add dynamic updates here

console.log('WireSploit Sessions page loaded.');