import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to the database sucessfully");
  } catch (err) {
    console.log("Error connecting to the database: ", err);
  }
})();

app.listen(PORT, (err) => {
  if (err) {
    throw new Error(err);
  } else {
    console.log(`Server is running on port ${PORT}`);
  }
});
