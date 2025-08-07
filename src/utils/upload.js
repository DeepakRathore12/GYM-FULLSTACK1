const path = require('path');
const fs = require('fs');

/**
 * Handles saving an uploaded file (from express-fileupload) to the /uploads directory.
 * @param {object} uploadedFile - The file object from req.files
 * @param {string} [destFolder='uploads'] - The destination folder
 * @returns {Promise<{url: string, name: string, mimetype: string, size: number}>}
 */
function saveUploadedFile(uploadedFile, destFolder = 'uploads') {
  return new Promise((resolve, reject) => {
    const uploadDir = path.resolve(destFolder);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const uniqueName = Date.now() + '-' + uploadedFile.name.replace(/\s+/g, '_');
    const uploadPath = path.join(uploadDir, uniqueName);

    uploadedFile.mv(uploadPath, (err) => {
      if (err) return reject(err);
      resolve({
        url: `/uploads/${uniqueName}`,
        name: uploadedFile.name,
        mimetype: uploadedFile.mimetype,
        size: uploadedFile.size,
      });
    });
  });
}

module.exports = { saveUploadedFile };
