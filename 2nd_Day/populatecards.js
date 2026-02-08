// Load card data from JSON file
fetch('cards.json')
    .then(response => response.json())
    .then(cards => {
        const container = document.getElementById('card-container');
        
        // Create a card for each card data
        cards.forEach(data => {
            const card = document.createElement('usercard');
            card.innerHTML = `
                <p>ID: ${data.id}</p>
                <h1>Title: ${data.title}</h1>
                <h5>Category: ${data.category}</h5>
            `;
            container.appendChild(card);
        });
    })
    .catch(error => console.error('Error loading card data:', error));
    
    document.getElementById('category-filter').addEventListener('change', (e) => {
        const selected = e.target.value;
        document.querySelectorAll('usercard').forEach(card => {
            const category = card.querySelector('h5').textContent.split(': ')[1];
            card.style.display = selected === 'all' || category === selected ? 'block' : 'none';
        });
    });
