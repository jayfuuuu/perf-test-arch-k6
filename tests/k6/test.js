import { check } from "k6";

import {
  SHARED_ITERATIONS_SCENARIO,
  CONSTANT_VUS,
  ARRIVAL_RATE_SCENARIO,
} from "./scenario.js";

import { contacts_api, news_api, flip_coin_api } from "./api.js";

export const options = {
  scenarios: {
    contacts: SHARED_ITERATIONS_SCENARIO,
    news: CONSTANT_VUS,
    flip_coin: ARRIVAL_RATE_SCENARIO,
  },
};

function checkStatus200(res) {
  check(res, { "is status 200": (r) => r.status === 200 });
}

export function contacts() {
  checkStatus200(contacts_api());
}

export function news() {
  checkStatus200(news_api());
}

export function flip_coin() {
  checkStatus200(flip_coin_api());
}
