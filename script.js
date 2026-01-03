const sampleProducts = [
            {
                emoji: '🍛',
                category: 'Home Food',
                title: 'Authentic Homemade Tiffin Service',
                seller: 'Anjali\'s Kitchen',
                location: 'Gurgaon, 2.3 km away',
                rating: 4.9,
                reviews: 127
            },
            {
                emoji: '🎨',
                category: 'Handicraft',
                title: 'Hand-painted Canvas Wall Art',
                seller: 'Creative Corner by Riya',
                location: 'Delhi, 3.5 km away',
                rating: 4.8,
                reviews: 89
            },
            {
                emoji: '🧵',
                category: 'Fashion',
                title: 'Custom Embroidered Kurtas',
                seller: 'Threads & Needles Boutique',
                location: 'Noida, 4.1 km away',
                rating: 4.7,
                reviews: 156
            },
            {
                emoji: '🍰',
                category: 'Bakery',
                title: 'Fresh Baked Breads & Cakes',
                seller: 'Baker\'s Delight',
                location: 'Gurgaon, 1.8 km away',
                rating: 5.0,
                reviews: 203
            },
            {
                emoji: '🪴',
                category: 'Home Decor',
                title: 'Handcrafted Plant Pots',
                seller: 'Green Thumb Creations',
                location: 'Faridabad, 5.2 km away',
                rating: 4.6,
                reviews: 74
            },
            {
                emoji: '💍',
                category: 'Jewelry',
                title: 'Handmade Silver Jewelry',
                seller: 'Artisan Jewels',
                location: 'Delhi, 3.9 km away',
                rating: 4.9,
                reviews: 142
            }
        ];

        function loadProducts() {
            const grid = document.getElementById('productsGrid');
            sampleProducts.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="product-image">${product.emoji}</div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <div class="product-title">${product.title}</div>
                        <div class="product-seller">By ${product.seller}</div>
                        <div class="product-location">📍 ${product.location}</div>
                        <div class="product-rating">
                            <span class="stars">★★★★★</span>
                            <span>${product.rating} (${product.reviews} reviews)</span>
                        </div>
                    </div>
                `;
                card.onclick = () => alert('Product details - Connect to backend to show full information and contact seller');
                grid.appendChild(card);
            });
        }

        function searchLocation() {
            const location = document.getElementById('locationInput').value;
            if (location) {
                alert(`Searching for sellers near: ${location}\n\nThis would connect to backend API to:\n1. Geocode location\n2. Query database for nearby sellers\n3. Display filtered results`);
            } else {
                alert('Please enter your location');
            }
        }

        loadProducts();