const fs = require("fs");
const path = require("path");
// Use the current directory
const directoryPath = process.cwd();
fs.readdir(directoryPath, (err, files) => {
  if (err) {
    console.error("Error reading directory:", err);
    return;
  }
  files.forEach((file) => {
    const oldPath = path.join(directoryPath, file);
    const newPath = path.join(directoryPath, file.replace(/\s+/g, ""));
    // Only rename if the new path is different
    if (oldPath !== newPath) {
      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          console.error("Error renaming file:", err);
        } else {
          console.log(`Renamed: ${file} -> ${file.replace(/\s+/g, "")}`);
        }
      });
    }
  });
});
