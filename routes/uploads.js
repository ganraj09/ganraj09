const express = require("express")
const router = express.Router();
const upload = require('../middleware/uploads');

router.post("/uploads", upload.array("image", 3), (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ msg: "No files uploaded" });
    }

    const imageUrls = req.files.map(file => {
        return `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;
    });

    res.json({ msg: "Images uploaded successfully", imageUrls });
});




// Upload a single video file (field name should be "video")
router.post("/uploadsvideo", upload.single("video"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ msg: "No video uploaded" });
    }

    const videoUrl = `${ req.protocol }://${req.get("host")}/uploads/videos/${req.file.filename}`;
        res.json({ msg: "Video uploaded successfully", videoUrl });
});

module.exports = router;
module.exports = router;