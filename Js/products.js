// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
  {
    id: 1,
    name: "Black Leather Handbag",
    category: "Handbags",
    price: 130,
    hue: 24,
    featured: true,
    image: "images/bag.black.jpg",
    description:
      "Structured top-handle satchel, brings instant luxury to any outfit.",
  },
  {
    id: 2,
    name: "Gold Earring and Necklace Set",
    category: "Jewelry",
    price: 100,
    hue: 140,
    featured: true,
    image: "images/necklace-earring,gold.jpg",
    description:
      "Gold-Toned necklace and drop earring set, elevate your  outfit.",
  },
  {
    id: 3,
    name: "Faux-Leather Handbag with Matching Wallet",
    category: "Handbags",
    price: 150,
    hue: 32,
    featured: false,
    image: "images/bag.brown.jpg",
    description:
      "Upgrade your wardrobe with this chic taupe quilted handbag and matching zip wallet set.",
  },
  {
    id: 4,
    name: "Croc-Embossed Handbags",
    category: "Handbags",
    price: 180,
    hue: 210,
    featured: false,
    image: "images/bag.multi.jpg",
    description:
      "Classy, bold and effortlessly stylish, elevate your workwear or weekend look.",
  },
  {
    id: 5,
    name: "Cognac-Brown Faux-Leather Handbag",
    category: "Handbags",
    price: 200,
    hue: 10,
    featured: false,
    image: "images/bag.orange.jpg",
    description:
      "Pure luxury in every stitch!Step out in style with this gorgeous espresso studded handbag.",
  },
  {
    id: 6,
    name: "Two-Tone Sculpted Hinged cuff Bangle",
    category: "Jewelry",
    price: 60,
    hue: 45,
    featured: false,
    image: "images/bracelet.jpg",
    description:
      "Easy to slip on, effortlessly modern and guarranteed to match every piece of jewelry you own.",
  },
  {
    id: 7,
    name: "Dual Pearl Sculptural Bypass Cuff",
    category: "Jewelry",
    price: 65,
    hue: 38,
    featured: false,
    image: "images/bracelet.pearl.jpg",
    description: "Blends timeless elegance with a bold, modern twist.",
  },
  {
    id: 8,
    name: "Twin-Crystal Oval Bypass Cuff",
    category: "Jewelry",
    price: 60,
    hue: 330,
    featured: false,
    image: "images/diamondbracelet.jpg",
    description:
      "Catches the light with every move and slips on in seconds thanks to its easy-wear hidden hinge.",
  },
  {
    id: 9,
    name: "Twin-Spere Pearl Orbit Cuff",
    category: "Jewelry",
    price: 50,
    hue: 190,
    featured: false,
    image: "images/bracelet.pearl2.jpg",
    description: "Double the pearls, double the elegance.",
  },
  {
    id: 10,
    name: "2-Piece Blazer & Floral Dress set",
    category: "Clothing",
    price: 250,
    hue: 260,
    featured: false,
    image: "images/dress.green.jpg",
    description: "Boss energy meets effortless elegance",
  },
  {
    id: 11,
    name: "Black & Gold Belted Puff-Sleeve Dress",
    category: "Clothing",
    price: 200,
    hue: 90,
    featured: false,
    image: "images/dress.black.jpg",
    description:
      "Every inch of this dress is made to flatter your figure and turn heads.",
  },
  {
    id: 12,
    name: "Royal Blue Ruffle & Yellow Floral PLeated Dress",
    category: "Clothing",
    price: 260,
    hue: 16,
    featured: true,
    image: "images/dress.blue.jpg",
    description: "Walk into the room and own the spotlight.",
  },
  {
    id: 13,
    name: "Blush & Burgundy Floral Tiered Belted Dress",
    category: "Clothing",
    price: 150,
    hue: 50,
    featured: false,
    image: "images/dress.pink.jpg",
    description: "Soft, chic and effortlessly classy.",
  },
  {
    id: 14,
    name: "Burgundy & Gold Ankara Tiered Ruffle Dress",
    category: "Clothing",
    price: 210,
    hue: 110,
    featured: false,
    image: "images/dress.red.jpg",
    description: "Bold, regal and impossible to ignore.",
  },
  {
    id: 15,
    name: "Navy Blue & Gold Ankara Tiered Ruffle Dress",
    category: "Clothing",
    price: 210,
    hue: 110,
    featured: false,
    image: "images/dress.stars.jpg",
    description: "Regal in navy, radiant in gold.",
  },
  {
    id: 16,
    name: "White & Gold Enbroidered Medallion Boubou Kaftan Gown",
    category: "Clothing",
    price: 150,
    hue: 110,
    featured: false,
    image: "images/dress.white.jpg",
    description: "Pure grace, unmatched royalty.",
  },
  {
    id: 17,
    name: "Woman's Pearl-Accented Bow Flat Thong Sandals",
    category: "Footwear",
    price: 50,
    hue: 110,
    featured: false,
    image: "images/footwear.bowtie.jpg",
    description: "Comfort meets effortless class.",
  },
  {
    id: 18,
    name: "Frayed Denim Rhinestone Platfrom Slides",
    category: "Footwear",
    price: 40,
    hue: 110,
    featured: false,
    image: "images/footwear.frays.jpg",
    description: "Casual, comfy and dripping in sparkle.",
  },
  {
    id: 19,
    name: "Women's Sculpted Gold Oval Dome Flat Sandals",
    category: "Footwear",
    price: 40,
    hue: 110,
    featured: true,
    image: "images/footwear.gold.jpg",
    description: "Effortless luxury in every single step.",
  },
  {
    id: 20,
    name: "Women's Frayed Denim Crystal-Buckle Sandals",
    category: "Footwear",
    price: 35,
    hue: 110,
    featured: false,
    image: "images/footwear.jeans.jpg",
    description: "Denim just got a luxury upgrade.",
  },
  {
    id: 21,
    name: "Women's Woven Mesh Pearl & Satin Bow Mules",
    category: "Footwear",
    price: 85,
    hue: 110,
    featured: false,
    image: "images/footwear.pearls.jpg",
    description: "Chic, breathable and oh-so-comfortable.",
  },
  {
    id: 22,
    name: "Women's Tunic Blouse & Tailored Navy Trousers Set",
    category: "Clothing",
    price: 350,
    hue: 110,
    featured: false,
    image: "images/officewear.blue.jpg",
    description: "Executive elegance made effortless.",
  },
  {
    id: 23,
    name: "Women's Flutter-Sleeve Blous & Navy Trousers Set",
    category: "Clothing",
    price: 260,
    hue: 110,
    featured: false,
    image: "images/officewear.pink.jpg",
    description: "Soft, classy and boardroom-ready.",
  },
  {
    id: 24,
    name: "Women's Ivory White Blouse & Tailored Navy Trousers Set",
    category: "Clothing",
    price: 260,
    hue: 110,
    featured: false,
    image: "images/officewear.wite.jpg",
    description: "Bold, regal and impossible to ignore.",
  },
  {
    id: 25,
    name: "Ghanaian Kente Cloth",
    category: "Fabric",
    price: 300,
    hue: 110,
    featured: true,
    image: "images/kente.jpg",
    description: "Woven with royalty, made for your biggest moments.",
  },
  {
    id: 26,
    name: "100% Cotton Wax Block Print Fabric",
    category: "Fabric",
    price: 100,
    hue: 110,
    featured: false,
    image: "images/fabric.jpg",
    description: "Clean, crisp and effortlessly classy.",
  },
  {
    id: 27,
    name: "100% Cotton Wax Block Print Fabric",
    category: "Fabric",
    price: 100,
    hue: 110,
    featured: false,
    image: "images/material.blue.jpg",
    description: "Timely floral elegance in sky blue & black.",
  },
  {
    id: 28,
    name: "Luxury Hand-Beaded Net Lace",
    category: "Fabric",
    price: 90,
    hue: 110,
    featured: false,
    image: "images/lace.pink.jpg",
    description: "Steal the spotlight in pure luxury.",
  },
  {
    id: 29,
    name: "Heavy Corded Guipure",
    category: "Fabric",
    price: 100,
    hue: 110,
    featured: false,
    image: "images/lace.white.jpg",
    description: "Efforless grace in pure white",
  },
];
const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria
hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to 
cart</button>
        </div>
      </div>
    </article>`;
}
