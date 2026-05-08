import express from "express";
import { Primeschema } from "../components/schema.js";
import { NaiveMethod } from "../../Methods/Method1.js";
import SquareRootMethod from "../../Methods/Method2.js";
import SieveMethod from "../../Methods/Method3.js";

const router = express.Router();

const Primemethods = {
  NaiveMethod,
  SquareRootMethod,
  SieveMethod,
};

const isValidNumber = (num) =>
  typeof num === "number" &&
  Number.isFinite(num) &&
  Number.isInteger(num) &&
  Number.isSafeInteger(num);

router.post("/calculate", async (req, res) => {
  try {
    const { start, end, method } = req.body || {};
    if ([start, end, method].some((v) => v === undefined || v === null)) {
      return res.status(400).json({
        success: false,
        message: "start, end and method are required",
      });
    }
    if (!isValidNumber(start) || !isValidNumber(end)) {
      return res.status(400).json({
        success: false,
        message: "start and end must be valid safe integers",
      });
    }
    const methodFn = Primemethods[method];
    if (!methodFn) {
      return res.status(400).json({
        success: false,
        message: "Invalid method",
      });
    }
    if (start < 0 || end < 0) {
      return res.status(400).json({
        success: false,
        message: "Negative numbers are not allowed",
      });
    }

    let from = Math.min(start, end);
    let to = Math.max(start, end);
    from = Math.max(2, from);

    if (from > to) {
      return res.status(200).json({
        success: true,
        primes: [],
        numberOfPrimes: 0,
        execTime: "0 ms",
      });
    }
    const startedAt = Date.now();
    const primes = methodFn(from, to);
    const execTime = Date.now() - startedAt;

    if (!Array.isArray(primes)) {
      throw new Error("Invalid prime method response");
    }
    await Primeschema.create({
      range: { start: from, end: to },
      method,
      result: primes,
      execTime,
      numberOfPrimes: primes.length,
    });
    return res.status(200).json({
      success: true,
      primes,
      numberOfPrimes: primes.length,
      execTime: `${execTime} ms`,
      method,
      range: { start: from, end: to },
    });
  } catch (error) {
    console.error("Prime route error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

export default router;
