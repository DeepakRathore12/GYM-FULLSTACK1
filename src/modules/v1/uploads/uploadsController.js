const { saveUploadedFile } = require('../../../utils/upload');

const uploadFile = async (req, res) => {
  try {
    if (!req.files || !req.files.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    const uploadedFile = req.files.file;
    const fileInfo = await saveUploadedFile(uploadedFile);
    return res.json({
      success: true,
      message: 'File uploaded successfully',
      file: fileInfo,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'File upload failed', error: err.message });
  }
};

module.exports = { uploadFile };
