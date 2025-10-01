
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) {
  process.env.PLAYWRIGHT_BROWSERS_PATH = "0";
}
process.env.VERCEL = process.env.VERCEL || "1";

const fs = require("fs");
const path = require("path");
const TMP_LOG = "/tmp/logs.json";
function isLogsFile(p) {
  try { return path.basename(p || "").toLowerCase() === "logs.json"; } catch { return false; }
}
const _readFileSync = fs.readFileSync;
fs.readFileSync = function(p, ...rest) {
  if (isLogsFile(p)) {
    try { return _readFileSync(TMP_LOG, ...rest); } catch (e) { return Buffer.from("[]"); }
  }
  return _readFileSync(p, ...rest);
};
const _writeFileSync = fs.writeFileSync;
fs.writeFileSync = function(p, data, ...rest) {
  if (isLogsFile(p)) return _writeFileSync(TMP_LOG, data, ...rest);
  return _writeFileSync(p, data, ...rest);
};
const _openSync = fs.openSync;
fs.openSync = function(p, flags, mode) {
  if (isLogsFile(p)) return _openSync(TMP_LOG, flags, mode);
  return _openSync(p, flags, mode);
};
try { fs.mkdirSync("/tmp", { recursive: true }); } catch {}
