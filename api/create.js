
const { runApp } = require("../lib/runner");

module.exports = async (req, res) => {
  try {
    let args = [];
    const q = req.query || {}; const b = req.body || {}; const v = (q["n"] || b["n"] || "").toString().trim(); if (v) args.push(v);
    const r = await runApp("create", args);
    const ok = r.code === 0 || r.code === null;
    res.status(ok ? 200 : 500).json({
      success: ok,
      command: "create", args,
      stdout: r.out,
      stderr: r.err
    });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
};
