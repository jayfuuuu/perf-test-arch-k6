import { BASE_CONSTANT_ARRIVAL_RATE } from "../../scenarios/base_scenario.js";

export const CONSTANT_ARRIVAL_RATE = {
  ...BASE_CONSTANT_ARRIVAL_RATE,
  rate: 1,
  timeUnit: "10s",
  maxVUs: 100,
  exec: "search",
};
