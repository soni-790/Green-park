import React, { useState } from "react";

const menuData = {
  Breakfast: [
    { name: "Continental Platter", desc: "Fresh pastries, fruit, and preserves", price: 350, img: "https://media.istockphoto.com/id/626000834/photo/luxury-delicious-appetizer-serving.webp?a=1&b=1&s=612x612&w=0&k=20&c=FmQW_yeUwu51T8zmBW9fcyPo0553VpUtCtna6S8zFjI=" },
    { name: "Herb Omelette", desc: "Free-range eggs with garden herbs", price: 250, img: "https://images.unsplash.com/photo-1630684789447-2484443c6c1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEhlcmIlMjBPbWVsZXR0ZXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Avocado Toast", desc: "Whole-grain toast with smashed avocado", price: 300, img: "https://media.istockphoto.com/id/1139597774/photo/toast-with-mashed-avocado-arugula.webp?a=1&b=1&s=612x612&w=0&k=20&c=u-e3Yqtq0V_nWGP5hYGt0auBtLvPtUROW-T4BdbEAo0=" },
    { name: "Pancake Stack", desc: "Served with maple syrup and berries", price: 280, img: "https://media.istockphoto.com/id/1161996776/photo/stack-of-pancakes-with-maple-syrup-and-fresh-blueberries.webp?a=1&b=1&s=612x612&w=0&k=20&c=Ajrt63WSPTfF9I0dGX7xTUh98a1L7kOZHbEobi1_cEc=" },
  ],

  Starters: [
    { name: "Bruschetta", desc: "Toasted bread with tomato and basil", price: 220, img: "https://media.istockphoto.com/id/1181611076/photo/homemade-italian-bruschetta-on-rustic-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=4u8g_xbhqs3XzB6PuC4MmkoEuwgEleDsAw74ChgO2Jk=" },
    { name: "Crispy Veg Spring Rolls", desc: "Filled with fresh veggies & sweet chili sauce", price: 200, img: "https://media.istockphoto.com/id/1396682263/photo/bread-spring-roll.webp?a=1&b=1&s=612x612&w=0&k=20&c=ASO5IkpVgn8aIUn8VcTU-SuCo4-JpGThAKOIsr-9hhI=" },
    { name: "Chicken Tikka", desc: "Marinated chicken skewers roasted to perfection", price: 350, img: "https://media.istockphoto.com/id/2185257273/photo/indian-curry-tikka-masala-chicken-lamb-mutton-rogan-josh-with-rice-and-naan-bread-dark.webp?a=1&b=1&s=612x612&w=0&k=20&c=UUcFWotW2prUYu4oHQpsWPUcjqqEcNf_OIRKEnRHWTw=" },
    { name: "Cheese Balls", desc: "Crispy fried cheese bites", price: 180, img: "https://media.istockphoto.com/id/155140446/photo/cheese-ball-with-crackers.webp?a=1&b=1&s=612x612&w=0&k=20&c=tDBSzmUuq3Ss6eXbkoYHyCqjDKFiNKA1XANFVtVJE3E=" },
  ],

  Soups: [
    { name: "Tomato Basil Soup", desc: "Creamy tomato soup with a hint of basil", price: 180, img: "https://media.istockphoto.com/id/1648305832/photo/tomato-soup-vegan-dish-on-white.webp?a=1&b=1&s=612x612&w=0&k=20&c=KYDEpgf36FBV_3PbSDx25u3VyOLQwDedSDmyr-dxDW4=" },
    { name: "Hot & Sour Soup", desc: "Tangy soup with mixed vegetables", price: 200, img: "https://media.istockphoto.com/id/1333237441/photo/hot-and-sour-soup.webp?a=1&b=1&s=612x612&w=0&k=20&c=LpJoA5PN_ID5DrlFT4lQQ0naGLONubVld2xNnwQVBTQ=" },
    { name: "Sweet Corn Soup", desc: "Classic comfort soup with sweet corn kernels", price: 170, img: "https://media.istockphoto.com/id/174833721/photo/cream-of-corn-soup.webp?a=1&b=1&s=612x612&w=0&k=20&c=P5KdWLstK_Cp04ipJ6Z-0Wi9NMezaYZNcQEh_viRSEg=" },
    { name: "Chicken Clear Soup", desc: "Light and flavorful chicken broth", price: 220, img: "https://media.istockphoto.com/id/468932181/photo/chicken-soup-with-rice-and-vegetables.webp?a=1&b=1&s=612x612&w=0&k=20&c=JkHW4rYehgCDZQBxKRj9fj7xnR7GDBJfDrFSROzhwrA=" },
  ],

  Lunch: [
    { name: "Grilled Salmon", desc: "Served with seasonal vegetables", price: 650, img: "https://media.istockphoto.com/id/1214416414/photo/barbecued-salmon-fried-potatoes-and-vegetables-on-wooden-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=AgidLz6RYOwAgDjKVOfDQhR6ePaRIRR6fcIM5Fp9P0A=" },
    { name: "Paneer Butter Masala", desc: "Cottage cheese cooked in rich tomato gravy", price: 480, img: "https://images.unsplash.com/photo-1701579231378-3726490a407b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGFuZWVyJTIwQnV0dGVyJTIwTWFzYWxhfGVufDB8fDB8fHww" },
    { name: "Caesar Salad", desc: "Crisp lettuce, parmesan & croutons", price: 300, img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2Flc2FyJTIwU2FsYWR8ZW58MHx8MHx8fDA%3D" },
    { name: "Vegetable Biryani", desc: "Aromatic rice with mixed vegetables", price: 420, img: "https://images.unsplash.com/photo-1737210235283-7675f83efc59?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VmVnZXRhYmxlJTIwQmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D" },
  ],

  Dinner: [
    { name: "Ratatouille", desc: "Slow-cooked seasonal vegetables", price: 450, img: "https://plus.unsplash.com/premium_photo-1713635953474-b74990274152?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmF0YXRvdWlsbGV8ZW58MHx8MHx8fDA%3D" },
    { name: "Butter Chicken", desc: "Tender chicken in creamy tomato sauce", price: 520, img: "https://images.unsplash.com/photo-1728910107534-e04e261768ae?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QnV0dGVyJTIwQ2hpY2tlbnxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Mushroom Risotto", desc: "Creamy risotto with fresh herbs", price: 500, img: "https://images.unsplash.com/photo-1595908129746-57ca1a63dd4d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TXVzaHJvb20lMjBSaXNvdHRvfGVufDB8fDB8fHww" },
    { name: "Tandoori Roti Basket", desc: "Assorted Indian bread basket", price: 220, img: "https://images.unsplash.com/photo-1756137949459-8aad8455d040?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGFuZG9vcmklMjBSb3RpfGVufDB8fDB8fHww" },
  ],

  Beverages: [
    { name: "Signature Green Tea", desc: "Organic herbs blend", price: 120, img: "https://plus.unsplash.com/premium_photo-1754170080041-498f3aaa7234?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U2lnbmF0dXJlJTIwR3JlZW4lMjBUZWF8ZW58MHx8MHx8fDA%3D" },
    { name: "Cold Coffee", desc: "Iced coffee topped with whipped cream", price: 180, img: "https://images.unsplash.com/photo-1530373239216-42518e6b4063?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29sZCUyMENvZmZlZXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Fresh Lime Soda", desc: "Refreshing sweet & salty twist", price: 100, img: "https://plus.unsplash.com/premium_photo-1661510500212-e3d96478a574?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RnJlc2glMjBMaW1lJTIwU29kYXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Cappuccino", desc: "Classic Italian coffee with foam", price: 160, img: "https://plus.unsplash.com/premium_photo-1674327105280-b86494dfc690?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q2FwcHVjY2lub3xlbnwwfHwwfHx8MA%3D%3D" },
  ],

  Desserts: [
    { name: "Molten Chocolate Cake", desc: "With vanilla gelato", price: 220, img: "https://plus.unsplash.com/premium_photo-1726729315154-e7f9ff98afb7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TW9sdGVuJTIwQ2hvY29sYXRlJTIwQ2FrZXxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Tiramisu", desc: "Italian layered coffee dessert", price: 280, img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGlyYW1pc3V8ZW58MHx8MHx8fDA%3D" },
    { name: "Fruit Tart", desc: "Seasonal fruits with custard base", price: 240, img: "https://images.unsplash.com/photo-1620980776848-84ac10194945?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RnJ1aXQlMjBUYXJ0fGVufDB8fDB8fHww" },
    { name: "Cheesecake", desc: "Classic New York-style cheesecake", price: 260, img: "https://plus.unsplash.com/premium_photo-1723651343962-75cd6cc5c308?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q2hlZXNlY2FrZXxlbnwwfHwwfHx8MA%3D%3D" },
  ],

  "Chef’s Specials": [
    { name: "Lobster Thermidor", desc: "French-style baked lobster with creamy sauce", price: 950, img: "https://plus.unsplash.com/premium_photo-1719611418448-d77d769e8ede?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TG9ic3RlciUyMFRoZXJtaWRvcnxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Truffle Pasta", desc: "Pasta tossed with truffle cream and parmesan", price: 880, img: "https://images.unsplash.com/photo-1643644598156-858b6d62405b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VHJ1ZmZsZSUyMFBhc3RhfGVufDB8fDB8fHww" },
    { name: "Stuffed Chicken Roulade", desc: "Filled with spinach and cheese, served with gravy", price: 720, img: "https://media.istockphoto.com/id/481356937/photo/stuffed-chicken-breast-with-salad.webp?a=1&b=1&s=612x612&w=0&k=20&c=IsKtVxon85ayVkqZvQ-A1i6BFRWnitBqzhkQ3awuJpg=" },
    { name: "Exotic Veg Platter", desc: "Chef’s choice of grilled vegetables and dips", price: 600, img: "https://images.unsplash.com/photo-1567489638976-1c621332c57f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RXhvdGljJTIwVmVnJTIwUGxhdHRlcnxlbnwwfHwwfHx8MA%3D%3D" },
  ],
};

const Menu = () => {
  const categories = Object.keys(menuData);
  const [active, setActive] = useState(categories[0]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="font-serif text-3xl mb-4">Restaurant Menu</h2>
      <p className="text-gray-600 mb-6">Discover the taste of Green Park Hotel — from fresh breakfasts to chef-curated delicacies.</p>

      {/* Category Buttons */}
      <div className="flex gap-3 flex-wrap mb-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              active === c
                ? "bg-green-700 text-white"
                : "bg-gray-100 hover:bg-green-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuData[active].map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col"
          >
            <img
              src={item.img}
              alt={item.name}
              className="rounded-lg h-40 w-full object-cover mb-3"
            />
            <h4 className="font-semibold text-lg">{item.name}</h4>
            <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
            <div className="flex justify-between items-center mt-auto">
              <span className="font-semibold text-green-700">₹{item.price}</span>
              <button className="bg-green-700 text-white px-3 py-1 rounded-full text-sm hover:bg-green-800 transition">
                Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
