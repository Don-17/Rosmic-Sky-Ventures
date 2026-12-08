const OWNER_WHATSAPP_NUMBER = "233246805524";
//show or hide the delivery field based on the selected rdio button
function toggleDeliveryFields() {
  const selectedMethod = document.querySelector(
    'input[name="fulfillment"]:checked',
  ).value;
  const deliveryFields = document.getElementById("delivery-fields");
  const pickupInfo = document.getElementById("pickup-info");

  if (selectedMethod === "Delivery") {
    deliveryFields.classList.remove("hidden");
    pickupInfo.classList.add("hidden");
  } else {
    deliveryFields.classList.add("hidden");
    pickupInfo.classList.remove("hidden");
  }
}

//handle 'place order' from submission
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    //1. get cart items using esisting cart.items()method
    const cartItems = Cart.items(); //returns{"1": 2, "3": 1}
    const itemsIds = Object.keys(cartItems);

    if (itemsIds.length === 0) {
      alert(
        "Your cart is empty! Please add some items before placing an order.",
      );
      return;
    }

    //2. Match IDs with your products list(from products.js)
    //note:check products.js to confirm if youtr array is maned 'products' or 'PRODUCTS'
    const productList = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];

    let itemsSummary = "";
    let grandTotal = 0;

    itemsIds.forEach((id, index) => {
      const qty = cartItems[id];
      //find matching product by ID
      const product = productList.find((p) => String(p.id) === String(id));

      if (product) {
        const subtotal = product.price * qty;
        itemsSummary += `${index + 1}. ${product.name} - GH₵${subtotal.toFixed(2)}\n`;
      } else {
        itemsSummary += `${index + 1}. Item #${id} (x${qty})\n`;
      }
    });

    //3. Build the whatapp message
    const selectedMethod = document.querySelector(
      'input[name="fulfillment"]:checkd',
    ).value;
    let message = `*NEW ORDER - ROSMIC SKY VENTURES*\n`;
    message += `------------------------------\n`;
    message += `*ORDER ITEMS: \n${itemsSummary}`;

    if (selectedMethod === "Delivery") {
      const fullName = document.getElementById("fullName").value.trim();
      const phoneNumber = document.getElementById("phoneNumber").value.trim();
      const location = document.getElementById("location").value.trim();

      if (!fullName || !phoneNumber || !location) {
        alert(
          "Please fill in your Full Name, Phone Number, and Delivery Location.",
        );
        return;
      }
      message += `*Customer Name:* ${fullName}\n`;
      message += `*Phone Number:* ${phoneNumber}\n`;
      message += `*Delivery Location:* ${location}`;
    } else {
      message += `_Cstomer will pick up the order from the shop._\n`;
    }

    message += `-----------------\n`;
    message += `Please confirm my order and payment details.`;

    //4. Send to whatsapp
    const whatappURL = `https://wa.me{233246805524}?text=${encodeURIComponent(message)}`;
    window.open(whatappURL, "_blank");
  });
}

//handle 'more enquires' button click
const enquireBtn = document.getElementById("enquireBtn");
if (enquireBtn) {
  enquireBtn.addEventListener("click", function () {
    const enquireMessage =
      "Hello Rosmic Sky Ventures! I am browsing your online shop and would like to make an  enquiry.";
    const whatappURL = `https://wa.me{233246805524}?text=${encodeURIComponent(enquireMessage)}`;
    window.open(whatappURL, "_blank");
  });
}
