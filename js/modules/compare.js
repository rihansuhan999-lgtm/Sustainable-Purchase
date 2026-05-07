function loadCompareList() {
    const compareList = JSON.parse(localStorage.getItem('compareList') || '[]');
    const container = document.getElementById('compare-table');
    
    if (!container) return;
    
    if (compareList.length === 0) {
        container.innerHTML = '<p>No products to compare. Add some from the products page!</p>';
        return;
    }
    
    const tableHtml = `
        <table>
            <thead>
                <tr>
                    <th>Feature</th>
                    ${compareList.map(p => `<th>${p.name}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Price</td>
                    ${compareList.map(p => `<td>$${p.price}</td>`).join('')}
                </tr>
                <tr>
                    <td>Eco Score</td>
                    ${compareList.map(p => `<td>${p.ecoScore}</td>`).join('')}
                </tr>
                <tr>
                    <td>Category</td>
                    ${compareList.map(p => `<td>${p.category}</td>`).join('')}
                </tr>
                <tr>
                    <td>Actions</td>
                    ${compareList.map(p => `<td><span class="remove-product" onclick="removeFromCompare(${p.id})">Remove</span></td>`).join('')}
                </tr>
            </tbody>
        </table>
    `;
    
    container.innerHTML = tableHtml;
}

function removeFromCompare(productId) {
    let compareList = JSON.parse(localStorage.getItem('compareList') || '[]');
    compareList = compareList.filter(p => p.id !== productId);
    localStorage.setItem('compareList', JSON.stringify(compareList));
    loadCompareList();
}

function clearCompare() {
    localStorage.removeItem('compareList');
    loadCompareList();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCompareList();
    
    const clearBtn = document.getElementById('clear-compare');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearCompare);
    }
});

window.removeFromCompare = removeFromCompare;