
const http = require("http");

const PORT = process.env.APP_PORT || 8080;
const APP_ENV = process.env.APP_ENV || "development";
const DB_USERNAME = process.env.DB_USERNAME;
const DB_PASSWORD = process.env.DB_PASSWORD;

const html = `
<!DOCTYPE html>
<html>
<head>
  <title>My Shopping Cart</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f4f6f9;
      margin: 0;
      padding: 40px;
    }
    .container {
      max-width: 850px;
      margin: auto;
      background: white;
      padding: 30px;
      border-radius: 12px;
    }
    h1 { color: #243b55; }
    .product {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 18px;
      border-bottom: 1px solid #ddd;
    }
    button {
      background: #1769aa;
      color: white;
      border: 0;
      padding: 10px 18px;
      border-radius: 5px;
      cursor: pointer;
    }
    .total {
      font-size: 22px;
      font-weight: bold;
      margin-top: 25px;
    }
    .status {
      color: green;
      background: #e8f7ec;
      padding: 12px;
      border-radius: 6px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Welcome to RoboShop!</h1>
    <p>Your online shopping cart</p>

    <div class="status" id="status">Loading application...</div>

    <h2>Available Products</h2>

    <div class="product">
      <div>
        <strong>Laptop</strong>
        <p>₹50,000</p>
      </div>
      <button onclick="addToCart(50000)">Add to Cart</button>
    </div>

    <div class="product">
      <div>
        <strong>Mobile</strong>
        <p>₹20,000</p>
      </div>
      <button onclick="addToCart(20000)">Add to Cart</button>
    </div>

    <div class="product">
      <div>
        <strong>Headphones</strong>
        <p>₹2,000</p>
      </div>
      <button onclick="addToCart(2000)">Add to Cart</button>
    </div>

    <h2>Your Cart</h2>
    <p>Items added: <span id="count">0</span></p>
    <div class="total">
      Total: ₹<span id="total">0</span>
    </div>
  </div>

  <script>
    let count = 0;
    let total = 0;

    function addToCart(price) {
      count++;
      total += price;
      document.getElementById("count").innerText = count;
      document.getElementById("total").innerText = total;
    }

    fetch('/api/config')
      .then(response => response.json())
      .then(data => {
        document.getElementById("status").innerText =
          "Application: " + data.environment +
          " | Database credentials loaded: " +
          data.databaseCredentialsLoaded;
      })
      .catch(() => {
        document.getElementById("status").innerText =
          "Application configuration unavailable";
      });
  </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  if (req.url === "/api/config") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });

    return res.end(JSON.stringify({
      environment: APP_ENV,
      databaseCredentialsLoaded:
        Boolean(DB_USERNAME && DB_PASSWORD)
    }));
  }

  if (req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    return res.end(JSON.stringify({ status: "healthy" }));
  }

  if (req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html"
    });
    return res.end(html);
  }

  res.writeHead(404);
  res.end("Page not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("RoboShop application running on port " + PORT);
});
