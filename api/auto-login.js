
const { runApp } = require("../lib/runner");

module.exports = async (req, res) => {
  try {
    let args = [];
    
    const r = await runApp("auto-login", args);
    const ok = r.code === 0 || r.code === null;
    res.status(ok ? 200 : 500).json({
      success: ok,
      command: "auto-login",
      stdout: r.out,
      stderr: r.err
    });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
};
