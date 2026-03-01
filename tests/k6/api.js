import http from "k6/http";

const BASE_URL = "https://test.k6.io/";

function get(path, apiName) {
  const params = { tags: { api_name: apiName } };
  return http.get(`${BASE_URL}${path}`, params);
}

/** Contact information page */
export const contacts_api = () => get("contacts.php", "contacts_api");

/** News page */
export const news_api = () => get("news.php", "news_api");

/** Flip coin page */
export const flip_coin_api = () => get("flip_coin.php", "flip_coin_api");
