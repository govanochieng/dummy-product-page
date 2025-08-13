document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const productContainer = document.querySelector('.product-container');
    const productTemplate = document.querySelector('#product-template');

    // --- Data ---
    // In a real application, this would come from a server/API
    // We've added a unique ID, changed the price to a number, and will generate the image URL dynamically.
    const initialProducts = [
        { id: 101, name: 'Cotton Hoodie', description: 'Soft, 100% cotton hoodie.', price: 29.99, rating: 4 },
        { id: 102, name: 'Denim Jeans', description: 'Classic fit blue denim jeans.', price: 49.99, rating: 5 },
        { id: 103, name: 'Leather Jacket', description: 'Stylish faux-leather jacket.', price: 79.99, rating: 4 },
        { id: 104, name: 'Running Shoes', description: 'Lightweight and comfortable.', price: 59.99, rating: 3 },
        { id: 106, name: 'Beanie Hat', description: 'Warm wool-blend beanie.', price: 14.99, rating: 5 },
        { id: 108, name: 'Sunglasses', description: 'UV400 protection sunglasses.', price: 24.99, rating: 4 },
    ];

    // --- Helper function to generate a new random product ---
    // This makes our "endless scroll" more realistic.
    let nextProductId = 200; // Start IDs for new products high to avoid conflicts
    function generateRandomProduct() {
        const names = ['T-Shirt', 'Backpack', 'Watch', 'Sneakers', 'Cap'];
        const descriptions = ['A stylish new item.', 'Limited edition.', 'High quality material.', 'Perfect for everyday use.'];
        return {
            id: nextProductId++,
            name: names[Math.floor(Math.random() * names.length)],
            description: descriptions[Math.floor(Math.random() * descriptions.length)],
            price: parseFloat((Math.random() * 100 + 10).toFixed(2)),
            rating: Math.floor(Math.random() * 3) + 3, // Rating between 3 and 5
        };
    }

    /**
     * Creates the star rating icons based on a number.
     * @param {number} rating - The rating from 1 to 5.
     * @param {HTMLElement} starsContainer - The container to put the stars in.
     */
    function createStars(rating, starsContainer) {
        starsContainer.innerHTML = ''; // Clear existing stars
        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('i');
            if (i <= rating) {
                star.className = 'fas fa-star'; // Solid star
            } else {
                star.className = 'far fa-star'; // Empty star
            }
            starsContainer.appendChild(star);
        }
    }

    /**
     * Creates a product card from a product data object and appends it to the container.
     * @param {object} product - The product data.
     */
    function createProductCard(product) {
        // Clone the template
        const card = productTemplate.cloneNode(true);

        // Remove the ID and make it visible
        card.removeAttribute('id');
        card.style.display = 'flex';

        // Populate the card with data
        // Use a placeholder image service with the product's unique ID
        // The 'seed' endpoint is more reliable than 'id' for getting a consistent, unique image.
        card.querySelector('img').src = `https://picsum.photos/seed/${product.id}/400/280`;
        card.querySelector('img').alt = product.name;
        card.querySelector('h1').textContent = product.name;
        card.querySelector('.description').textContent = product.description;
        card.querySelector('.price').textContent = `$${product.price.toFixed(2)}`;

        // Generate the stars
        const starsContainer = card.querySelector('.stars');
        createStars(product.rating, starsContainer);

        // Add the new card to the page
        productContainer.appendChild(card);
    }

    // --- Endless Scroll Logic ---
    let isLoading = false;
    function loadMoreProducts() {
        if (isLoading) return;
        isLoading = true;
        console.log("Loading more products...");

        // Simulate a network delay
        setTimeout(() => {
            // Generate and add 6 new random products
            for (let i = 0; i < 6; i++) {
                createProductCard(generateRandomProduct());
            }
            isLoading = false;
        }, 500);
    }

    // Initial load
    initialProducts.forEach(createProductCard);

    // Listen for scroll to the bottom
    window.addEventListener('scroll', () => {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 && !isLoading) {
            loadMoreProducts();
        }
    });
});