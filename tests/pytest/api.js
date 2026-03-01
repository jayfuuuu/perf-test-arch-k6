import http from "k6/http";
import { URLSearchParams } from "https://jslib.k6.io/url/1.0.0/index.js";

const BASE_URL = "https://docs.pytest.org/en/stable/";
const SEARCH = "search.html";

export function search_api(q) {
  /*** Search documentation page
  q(str): keyword
  ***/
  const url_with_params = new URLSearchParams([["q", q]]);
  const URL = `${BASE_URL.concat(SEARCH)}?${url_with_params.toString()}`;
  const params = {
    tags: { api_name: "search_api" },
  };
  let response = http.request("GET", URL, {}, params);
  return response;
}
