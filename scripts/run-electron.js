const { spawn } = require("node:child_process");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");

const platformExecutable = {
  darwin: path.join(
    projectRoot,
    "node_modules/electron/dist/Electron.app/Contents/MacOS/Electron"
  ),
  win32: path.join(projectRoot, "node_modules/electron/dist/electron.exe"),
  linux: path.join(projectRoot, "node_modules/electron/dist/electron")
};

const executable = platformExecutable[process.platform];

if (!executable) {
  throw new Error(`当前系统暂不支持：${process.platform}`);
}

const child = spawn(executable, [projectRoot, ...process.argv.slice(2)], {
  cwd: projectRoot,
  stdio: "inherit"
});

child.on("exit", (code) => process.exit(code ?? 0));
child.on("error", (error) => {
  console.error(error.message);
  process.exit(1);
});
