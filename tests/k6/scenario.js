import {
  BASE_SHARED_ITERATIONS_SCENARIO,
  BASE_CONSTANT_VUS,
  BASE_CONSTANT_ARRIVAL_RATE,
} from "../../scenarios/base_scenario.js";

export const SHARED_ITERATIONS_SCENARIO = {
  ...BASE_SHARED_ITERATIONS_SCENARIO,
  vus: 30,
  iterations: 100,
  exec: "contacts",
};

export const CONSTANT_VUS = {
  ...BASE_CONSTANT_VUS,
  vus: 50,
  exec: "news",
};

export const ARRIVAL_RATE_SCENARIO = {
  ...BASE_CONSTANT_ARRIVAL_RATE,
  rate: 1,
  timeUnit: "10s",
  maxVUs: 100,
  startTime: "30s",
  exec: "flip_coin",
};
