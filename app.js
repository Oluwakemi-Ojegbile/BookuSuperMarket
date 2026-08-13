const express = require("express");
const dotenv = require("dotenv");
const connectionDB = require("./Config/databaseConfig");
const app = express();

const productRoute = require("./Routes/ProductRoute");
const userRoute = require("./Routes/UserRoute");

dotenv.config();
connectionDB();

app.use(express.json());

app.use("/products", productRoute);
app.use("/users", userRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
