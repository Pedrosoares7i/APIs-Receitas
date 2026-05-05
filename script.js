document.getElementById('searchButton').addEventListener('click', function() {
    const ingredient = document.getElementById('ingredient').value.trim();

    if (ingredient === '') {
        alert('Por favor coloque um ingrediente');
        return;
    }

    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const resultsDiv = document.getElementById('results');
            resultsDiv.innerHTML = '';

            if (data.meals) {
                data.meals.forEach(meal => {
                    const mealDiv = document.createElement('div');
                    mealDiv.innerHTML = `
                        <h3>${meal.strMeal}</h3>
                        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" width="200">
                    `;
                    resultsDiv.appendChild(mealDiv);
                });
            } else {
                resultsDiv.innerHTML = `<p>Nenhuma receita encontrada para o ingrediente "${ingredient}".</p>`;
            }
        })
        .catch(error => {
            console.error('Erro ao buscar receitas:', error);
        });
});