import mongoose from "mongoose";
export function connect() {
  mongoose
    .connect(process.env.MONGO_DB_URI!)
    .then(() => console.log("connection success"))
    .catch((error) => console.log(error));
}

// import mongoose from "mongoose";

// export function connect() {
//   mongoose
//     .connect(process.env.MONGO_DB_URI!, {
//       // This forces the driver to use IPv4, bypassing the DNS SRV resolution bug
//       family: 4, 
//     })
//     .then(() => console.log("connection success"))
//     .catch((error) => {
//       console.error("MongoDB Connection Error Details:");
//       console.error(error);
//     });
// }
