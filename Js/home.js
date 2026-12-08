document.addEventListener("DOMContentLoaded", () => {
  const CATEGORY_IMAGES = {
    Handbags: "images/bag.black.jpg",
    Footwear: "images/footwear.gold.jpg",
    Jewelry: "images/necklace-earring,gold.jpg",
    Clothing: "images/dress.blue.jpg",
    Fabric: "images/kente.jpg",
  };
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter((p) => p.featured)
    .slice(0, 4)
    .map(productCard)
    .join("");
  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map((cat) => {
    const sample =
      PRODUCTS.find((p) => p.category === cat && p.image) ||
      PRODUCTS.find((p) => p.category === cat);
    const count = PRODUCTS.filter((p) => p.category === cat).length;
    const chosenImage = CATEGORY_IMAGES[cat] || (sample && sample.image);
    const bgStyle = chosenImage
      ? `<img src="${chosenImage}" alt="${cat}" style="position:absolute; inset:0; width 100%; height:100%; object-fit:cover; z-index:0;">
    <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.15)); z-index:1;"></div>`
      : "";
    return `
    <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}; position:relative; overflow:hidden; padding:0;">
       ${bgStyle}
       <div style="position:relative; z-index:2; padding:1.25rem; width:100%;">
       <span class="category-name" style="display:block; color:#fff;">${cat}</span>
       <span class="category-count" style="display:block; color:rgba( 255, 255, 255, 0.85);">${count} items</span>
    </div>
</a>`;
  }).join("");
  document.getElementById("year").textContent = new Date().getFullYear();
});
