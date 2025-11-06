// Track current set context for back navigation
let currentSet = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupModals();
    setupSearch();
});

// Render all products
function renderProducts() {
    const classicGrid = document.getElementById('classic-collection');
    const cityGrid = document.getElementById('city-collection');
    const setsGrid = document.getElementById('sets');
    const amenitiesGrid = document.getElementById('amenities');
    const homeGrid = document.getElementById('home');
    const groomingGrid = document.getElementById('grooming');

    // Render Discovery Size Classic Collection
    products.classicCollection.forEach(product => {
        const card = createProductCard(product);
        classicGrid.appendChild(card);
    });

    // Render Discovery Size City Collection
    products.cityCollection.forEach(product => {
        const card = createProductCard(product);
        cityGrid.appendChild(card);
    });

    // Render Sets
    products.sets.forEach(set => {
        const card = createSetCard(set);
        setsGrid.appendChild(card);
    });

    // Render Amenities
    products.amenities.forEach(product => {
        const card = createProductCard(product);
        amenitiesGrid.appendChild(card);
    });

    // Render Home
    products.home.forEach(product => {
        const card = createProductCard(product);
        homeGrid.appendChild(card);
    });

    // Render Grooming
    products.grooming.forEach(product => {
        const card = createProductCard(product);
        groomingGrid.appendChild(card);
    });
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    // Add disabled class if product is disabled
    if (product.disabled) {
        card.classList.add('disabled');
    }

    card.innerHTML = `<h3>${product.name}</h3>`;

    // Only add click event if not disabled
    if (!product.disabled) {
        card.addEventListener('click', () => {
            openBarcodeModal(product);
        });
    }

    return card;
}

// Create a set card element
function createSetCard(set) {
    const card = document.createElement('div');
    card.className = 'product-card set-card';

    // Add disabled class if set is disabled
    if (set.disabled) {
        card.classList.add('disabled');
    }

    card.innerHTML = `<h3>${set.name}</h3>`;

    // Only add click event if not disabled
    if (!set.disabled) {
        card.addEventListener('click', () => {
            openSetModal(set);
        });
    }

    return card;
}

// Modal functionality
function setupModals() {
    const barcodeModal = document.getElementById('barcode-modal');
    const setModal = document.getElementById('set-modal');
    const closeBtn = document.querySelector('.close');
    const closeSetBtn = document.querySelector('.close-set');
    const backArrow = document.getElementById('back-to-set');

    // Back arrow - return to set modal
    backArrow.addEventListener('click', () => {
        barcodeModal.style.display = 'none';
        if (currentSet) {
            openSetModal(currentSet);
        }
    });

    // Barcode modal close
    closeBtn.addEventListener('click', () => {
        barcodeModal.style.display = 'none';
        currentSet = null;
    });

    // Set modal close
    closeSetBtn.addEventListener('click', () => {
        setModal.style.display = 'none';
        currentSet = null;
    });

    // Close modals on outside click
    window.addEventListener('click', (event) => {
        if (event.target === barcodeModal) {
            barcodeModal.style.display = 'none';
            currentSet = null;
        }
        if (event.target === setModal) {
            setModal.style.display = 'none';
            currentSet = null;
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            // If viewing barcode from a set, go back to set instead of closing
            if (barcodeModal.style.display === 'block' && currentSet) {
                barcodeModal.style.display = 'none';
                openSetModal(currentSet);
            } else {
                barcodeModal.style.display = 'none';
                setModal.style.display = 'none';
                currentSet = null;
            }
        }
    });
}

// Open set modal with nested products
function openSetModal(set) {
    const modal = document.getElementById('set-modal');
    const setName = document.getElementById('set-name');
    const productsGrid = document.getElementById('set-products-grid');

    currentSet = set; // Store current set for back navigation
    setName.textContent = set.name;
    productsGrid.innerHTML = ''; // Clear previous products

    // Render products in the set
    set.products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `<h3>${product.name}</h3>`;

        card.addEventListener('click', () => {
            // Close set modal and open barcode modal
            modal.style.display = 'none';
            openBarcodeModal(product, true); // Pass true to indicate it's from a set
        });

        productsGrid.appendChild(card);
    });

    modal.style.display = 'block';
}

// Open barcode modal with product information
function openBarcodeModal(product, fromSet = false) {
    const modal = document.getElementById('barcode-modal');
    const productName = document.getElementById('product-name');
    const barcodeImage = document.getElementById('barcode-image');
    const barcodeNumber = document.getElementById('barcode-number');
    const backArrow = document.getElementById('back-to-set');

    // Show or hide back arrow depending on whether we came from a set
    if (fromSet && currentSet) {
        backArrow.style.display = 'block';
    } else {
        backArrow.style.display = 'none';
        currentSet = null;
    }

    productName.textContent = product.name;

    if (product.barcode) {
        barcodeImage.src = product.barcode;
        barcodeImage.style.display = 'block';
    } else {
        barcodeImage.style.display = 'none';
    }

    if (product.barcodeNumber) {
        barcodeNumber.textContent = product.barcodeNumber;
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

        const results = searchProducts(query);
        displaySearchResults(results, searchResults);
    });

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove('active');
        }
    });
}

// Search through all products
function searchProducts(query) {
    const results = {
        'Classic Collection': [],
        'City Collection': [],
        'Sets': [],
        'Oddities': [],
        'Home': [],
        'Grooming': []
    };

    // Search Classic Collection
    products.classicCollection.forEach(product => {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesAlias = product.aliases && product.aliases.some(alias => alias.includes(query));
        if (matchesName || matchesAlias) {
            results['Classic Collection'].push(product);
        }
    });

    // Search City Collection
    products.cityCollection.forEach(product => {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesAlias = product.aliases && product.aliases.some(alias => alias.includes(query));
        if (matchesName || matchesAlias) {
            results['City Collection'].push(product);
        }
    });

    // Search Sets
    products.sets.forEach(set => {
        if (set.name.toLowerCase().includes(query)) {
            results['Sets'].push(set);
        }
    });

    // Search Amenities
    products.amenities.forEach(product => {
        if (product.name.toLowerCase().includes(query)) {
            results['Oddities'].push(product);
        }
    });

    // Search Home
    products.home.forEach(product => {
        if (product.name.toLowerCase().includes(query)) {
            results['Home'].push(product);
        }
    });

    // Search Grooming
    products.grooming.forEach(product => {
        if (product.name.toLowerCase().includes(query)) {
            results['Grooming'].push(product);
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

                    if (item.isSet) {
                        openSetModal(item);
                    } else {
                        openBarcodeModal(item);
                    }
                });
                container.appendChild(itemEl);
            });
        }
    }

    if (!hasResults) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.textContent = 'No products found';
        container.appendChild(noResults);
    }

    container.classList.add('active');
}
