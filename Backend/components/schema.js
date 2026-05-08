import mongoose from "mongoose";

export const ConnectDb = () => {
  const mongoUrl = "mongodb://127.0.0.1:27017/prime_temp";
  mongoose
    .connect(mongoUrl)
    .then(() => {
      console.log("DB Connected Successfully");
    })
    .catch((e) => {
      console.log(e);
    });
};

const numSchema = new mongoose.Schema(
  {
    range: {
      start: {
        type: Number,
        required: true,
        min: 0,
      },
      end: {
        type: Number,
        required: true,
        min: 0,
      },
    },

    method: {
      type: String,
      required: true,
      enum: ["NaiveMethod", "SquareRootMethod", "SieveMethod"],
    },

    execTime: {
      type: Number,
      required: true,
      min: 0,
    },

    numberOfPrimes: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const Primeschema = mongoose.model("Primeschema", numSchema);
