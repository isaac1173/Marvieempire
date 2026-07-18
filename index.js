document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search');
  const products = document.querySelectorAll('.product');
  const searchSection = document.querySelector('.search-section');

  // Create a message element to show search text or feedback
  const feedbackMsg = document.createElement('p');
  feedbackMsg.style.marginTop = '10px';
  feedbackMsg.style.fontWeight = 'bold';
  feedbackMsg.style.color = '#555';
  searchSection.appendChild(feedbackMsg);

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.trim();
    const lowerSearchTerm = searchTerm.toLowerCase();
    let visibleCount = 0;

    // Update the message showing what perfume name is being typed
    if (searchTerm === '') {
      feedbackMsg.textContent = '';
    } else {
      feedbackMsg.textContent = `Searching for: "${searchTerm}"`;
    }

    products.forEach(product => {
      const productName = product.querySelector('h3').textContent.toLowerCase();

      if (productName.includes(lowerSearchTerm)) {
        product.style.display = ''; 
        visibleCount++;
      } else {
        product.style.display = 'none'; 
      }
    });

    // Handle case where zero perfumes match the name
    if (visibleCount === 0 && searchTerm !== '') {
      feedbackMsg.textContent = `No perfumes found matching "${searchTerm}"`;
    }
  });
});
