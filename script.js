const searchInput = document.getElementById('searchInput');
const suggestionsBox = document.getElementById('suggestions');

searchInput.addEventListener('input', async () => {
    const query = searchInput.value.trim();

    // Don't call API on empty input
    if (query.length === 0) {
        suggestionsBox.innerHTML = '';
        return;
    }

    try {
        const response = await fetch(`https://genzautocorrect-production.up.railway.app/api/suggest?word=${encodeURIComponent(query)}`);
        const data = await response.json(); // data is an array of strings

        suggestionsBox.innerHTML = ''; // clear old suggestions

        data.forEach(item => {
            const parts = item.split('$');

            if (parts.length < 2) return; // skip malformed

            const word = parts[0].trim();
            const meaning = parts[1].replace(/^\"|\"$/g, '').trim(); // remove quotes

            const suggestion = document.createElement('div');
            suggestion.className = 'suggestion';
            suggestion.textContent = word;
            suggestion.title = meaning;

            suggestion.addEventListener('click', () => {
                searchInput.value = word;
                suggestionsBox.innerHTML = '';
            });

            suggestionsBox.appendChild(suggestion);
        });

    } catch (error) {
        console.error('API fetch failed:', error);
    }
});
