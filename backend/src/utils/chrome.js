import fs from "fs";

export function getChromeExecutablePath() {
  const candidates = [
    process.env.CHROME_EXECUTABLE_PATH,
    "/usr/bin/chromium",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/google-chrome",
    "/snap/bin/chromium",
  ].filter(Boolean);

  const executablePath = candidates.find((candidate) =>
    fs.existsSync(candidate),
  );

  if (!executablePath) {
    throw new Error(
      "Chrome or Chromium executable not found. Set CHROME_EXECUTABLE_PATH to the browser binary.",
    );
  }

  return executablePath;
}
