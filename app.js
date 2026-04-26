const fs = require("fs");
const path = require("path");
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");

const dev = false;
const host = "0.0.0.0";
const port = process.env.PORT || 3000;

const logFile = path.join(__dirname, "startup-error.txt");

function logError(err) {
  try {
    const message =
      `[${new Date().toISOString()}]\n` +
      (err && err.stack ? err.stack : String(err)) +
      `\n\n`;
    fs.appendFileSync(logFile, message, "utf8");
  } catch (_) {}
}

const app = next({ dev, hostname: host, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => {
      try {
        const parsedUrl = parse(req.url, true);
        handle(req, res, parsedUrl);
      } catch (err) {
        logError(err);
        res.statusCode = 500;
        res.end("Internal Server Error");
      }
    }).listen(port, host, () => {
      console.log(`> Ready on http://${host}:${port}`);
    });
  })
  .catch((err) => {
    logError(err);
    process.exit(1);
  });