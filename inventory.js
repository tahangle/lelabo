// Initialize the inventory page
document.addEventListener('DOMContentLoaded', function() {
    renderInventory();
    setupModal();
    setupSearch();
});

// Render all inventory items
function renderInventory() {
    const fluidsGrid = document.getElementById('fluids');
    const oilsCCGrid = document.getElementById('oils-cc');
    const oilsCEGrid = document.getElementById('oils-ce');
    const bottlesGrid = document.getElementById('bottles');
    const pumpsGrid = document.getElementById('pumps');

    // Render Fluids
    inventory.fluids.forEach(item => {
        const card = createInventoryCard(item);
        fluidsGrid.appendChild(card);
    });

    // Render Oils CC
    inventory.oilsCC.forEach(item => {
        const card = createInventoryCard(item);
        oilsCCGrid.appendChild(card);
    });

    // Render Oils CE
    inventory.oilsCE.forEach(item => {
        const card = createInventoryCard(item);
        oilsCEGrid.appendChild(card);
    });

    // Render Bottles
    inventory.bottles.forEach(item => {
        const card = createInventoryCard(item);
        bottlesGrid.appendChild(card);
    });

    // Render Pumps
    inventory.pumps.forEach(item => {
        const card = createInventoryCard(item);
        pumpsGrid.appendChild(card);
    });
}

// Create an inventory card element
function createInventoryCard(item) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `<h3>${item.name}</h3>`;

    card.addEventListener('click', () => {
        openBarcodeModal(item);
    });

    return card;
}

// Modal functionality
function setupModal() {
    const modal = document.getElementById('barcode-modal');
    const closeBtn = document.querySelector('.close');

    // Close button
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close on outside click
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
}

// Open barcode modal with item information
function openBarcodeModal(item) {
    const modal = document.getElementById('barcode-modal');
    const productName = document.getElementById('product-name');
    const barcodeImage = document.getElementById('barcode-image');
    const barcodeNumber = document.getElementById('barcode-number');

    productName.textContent = item.name;

    if (item.barcode) {
        barcodeImage.src = item.barcode;
        barcodeImage.style.display = 'block';
    } else {
        barcodeImage.style.display = 'none';
    }

    if (item.barcodeNumber) {
        barcodeNumber.textContent = item.barcodeNumber;
    } else {
        barcodeNumber.textContent = 'Barcode not yet added';
    }

    modal.style.display = 'block';
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();

        if (query.length === 0) {
            searchResults.classList.remove('active');
            searchResults.innerHTML = '';
            return;
        }

        const results = searchInventory(query);
        displaySearchResults(results, searchResults);
    });

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove('active');
        }
    });
}

// Search through all inventory items
function searchInventory(query) {
    const results = {
        'Fluids': [],
        'Oils CC': [],
        'Oils CE': [],
        'Bottles': [],
        'Pumps': []
    };

    // Search Fluids
    inventory.fluids.forEach(item => {
        if (item.name.toLowerCase().includes(query)) {
            results['Fluids'].push(item);
        }
    });

    // Search Oils CC
    inventory.oilsCC.forEach(item => {
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesAlias = item.aliases && item.aliases.some(alias => alias.includes(query));
        if (matchesName || matchesAlias) {
            results['Oils CC'].push(item);
        }
    });

    // Search Oils CE
    inventory.oilsCE.forEach(item => {
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesAlias = item.aliases && item.aliases.some(alias => alias.includes(query));
        if (matchesName || matchesAlias) {
            results['Oils CE'].push(item);
        }
    });

    // Search Bottles
    inventory.bottles.forEach(item => {
        if (item.name.toLowerCase().includes(query)) {
            results['Bottles'].push(item);
        }
    });

    // Search Pumps
    inventory.pumps.forEach(item => {
        if (item.name.toLowerCase().includes(query)) {
            results['Pumps'].push(item);
        }
    });

    return results;
}

// Display search results
function displaySearchResults(results, container) {
    container.innerHTML = '';
    let hasResults = false;

    for (const [category, items] of Object.entries(results)) {
        if (items.length > 0) {
            hasResults = true;

            // Add category header
            const categoryHeader = document.createElement('div');
            categoryHeader.className = 'search-category';
            categoryHeader.textContent = category;
            container.appendChild(categoryHeader);

            // Add items
            items.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.className = 'search-item';
                itemEl.textContent = item.name;
                itemEl.addEventListener('click', () => {
                    container.classList.remove('active');
                    document.getElementById('search-input').value = '';
                    openBarcodeModal(item);
                });
                container.appendChild(itemEl);
            });
        }
    }

    if (!hasResults) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.textContent = 'No materials found';
        container.appendChild(noResults);
    }

    container.classList.add('active');
}
