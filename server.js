const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Хӯрокҳо (демо)
let foods = [
  { id: 1, name: "Шаурма", price: 250 },
  { id: 2, name: "Хот-Дог", price: 180 },
  { id: 3, name: "Бургер", price: 300 },
  { id: 4, name: "Пицца", price: 550 }
];

// гирифтани хӯрокҳо
app.get("/foods", (req, res) => {
  res.json(foods);
});

// сохтани заказ
app.post("/order", (req, res) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ error: "Items required" });
  }

  let total = 0;

  items.forEach(item => {
    const food = foods.find(f => f.id === item.id);
    if (food) {
      total += food.price * item.quantity;
    }
  });

  const commission = total * 0.15; // 15%
  const finalTotal = total + commission;

  res.json({
    city: "Москва / Московская область",
    currency: "RUB",
    subtotal: total,
    commission: commission,
    total: finalTotal
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
