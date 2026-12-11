import { products, findMatchingProducts } from './engine.js';

const form = document.querySelector('#needs-form');
const resultsContainer = document.querySelector('#results');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const userNeeds = {
    goal: document.querySelector('#goal').value,
    maxBudget: document.querySelector('#budget').valueAsNumber,
    allowDrilling: document.querySelector('#allow-drilling').checked,
  };

  const matches = findMatchingProducts(products, userNeeds);

  resultsContainer.replaceChildren();

  if (matches.length === 0) {
    resultsContainer.textContent =
      "No products match your current requirements.";
    return;
  }

  matches.forEach((product) => {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const description = document.createElement("p");

    heading.textContent = `${product.name} - ${product.price}`;
    description.textContent = product.reason;

    article.append(heading, description);
    resultsContainer.append(article);
  });
});
