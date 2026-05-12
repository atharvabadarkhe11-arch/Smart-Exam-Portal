const http = require("http");

const baseUrl = process.env.TEST_BASE_URL || "http://localhost:3001";
const paths = ["/", "/logins", "/signup", "/password/forgot"];

function request(path) {
  return new Promise((resolve, reject) => {
    http
      .get(baseUrl + path, (res) => {
        res.resume();
        res.on("end", () => resolve({ path, status: res.statusCode }));
      })
      .on("error", reject);
  });
}

(async () => {
  for (const path of paths) {
    const result = await request(path);
    if (result.status !== 200) {
      throw new Error(`${result.path} returned ${result.status}`);
    }
    console.log(`${result.path} OK`);
  }
})().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
