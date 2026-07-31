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
    applyTheme(root.classList.contains('light') ? 'dark' : 'light');
});

// ===== HEATMAP GRID =====
const heatmapColors = [
    'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red',
    'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red',
    'red', 'red', 'strong', 'strong', 'strong', 'strong', 'red', 'red',
    'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red',
    'soft', 'soft', 'soft', 'soft', 'neutral', 'neutral', 'neutral', 'neutral',
    'strong', 'strong', 'strong', 'strong', 'red', 'red', 'red', 'red',
    'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red',
    'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red',
    'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red', 'red'
];

const grid = document.getElementById('heatmapGrid');
if (grid) {
    heatmapColors.forEach(type => {
        const cell = document.createElement('div');
        cell.className = 'hex-cell';
        if (type === 'red') cell.style.backgroundColor = 'var(--hex-red)';
        else if (type === 'strong') cell.style.backgroundColor = 'var(--hex-red-strong)';
        else if (type === 'soft') cell.style.backgroundColor = 'var(--hex-red-soft)';
        else cell.style.backgroundColor = 'var(--hex-neutral)';
        grid.appendChild(cell);
    });
}

// ===== MODAL LOGIC =====
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const cancelBtn = document.getElementById('cancelModal');
const confirmBtn = document.getElementById('confirmModal');

function openModal() {
    modal.style.display = 'flex';
    setTimeout(() => {
        modalContent.classList.add('open');
    }, 10);
}

function closeModal() {
    modalContent.classList.remove('open');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 200);
}

if (cancelBtn) {
    cancelBtn.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
        confirmBtn.textContent = 'Executing...';
        setTimeout(() => {
            closeModal();
            confirmBtn.textContent = 'Confirm Execution';
        }, 1200);
    });
}

// ===== FINDING TOGGLE =====
(function() {
    const btn = document.getElementById('finding-toggle-btn');
    if (!btn) return;
    let active = false;

    btn.addEventListener('click', () => {
        active = !active;
        const rows = document.querySelectorAll('#timelineBody tr');
        rows.forEach(row => {
            const isTarget = row.innerText.includes('14:22:01.402');
            if (active) {
                if (isTarget) {
                    row.style.backgroundColor = 'var(--error)';
                    row.style.color = 'var(--on-error)';
                    row.style.opacity = '1';
                } else {
                    row.style.opacity = '0.3';
                }
            } else {
                row.style.backgroundColor = '';
                row.style.color = '';
                row.style.opacity = '';
            }
        });
        btn.style.boxShadow = active ? '0 0 10px color-mix(in srgb, var(--error) 60%, transparent)' : '';
    });
})();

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
    const panel = tabGroup.closest('.structures-panel');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // You could switch content here dynamically
        });
    });
});

// ===== VIEW DROPDOWN =====
const trigger = document.getElementById('viewDropdownTrigger');
const menu = document.getElementById('viewDropdownMenu');
const items = menu.querySelectorAll('.dropdown-item');

// Toggle dropdown on click
trigger.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('open');
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
  menu.classList.remove('open');
});

// Handle item selection
items.forEach(item => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    // Remove 'selected' from all items
    items.forEach(i => i.classList.remove('selected'));
    // Add 'selected' to clicked item
    item.classList.add('selected');
    // Close dropdown
    menu.classList.remove('open');
    // (Optional) update trigger text if needed
    // trigger.innerHTML = `${item.textContent.trim()} <span class="material-symbols-outlined" style="font-size:16px;">expand_more</span>`;
  });
});

// Set default selection (e.g., Grid View)
document.querySelector('.dropdown-item[data-value="grid"]')?.classList.add('selected');