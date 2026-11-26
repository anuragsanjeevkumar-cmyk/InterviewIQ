import multer from "multer";

export const upload = multer({
    // Resume files are processed immediately and never need persistent storage.
    // Memory storage avoids relying on Render's ephemeral filesystem or cwd.
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

export const uploadResume = (req, res, next) => {
    upload.single("resume")(req, res, (error) => {
        if (!error) return next()

        if (error instanceof multer.MulterError) {
            const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400
            const message = error.code === "LIMIT_FILE_SIZE"
                ? "Resume must be 5 MB or smaller."
                : "Resume upload was invalid. Please upload one PDF file."
            return res.status(status).json({ message })
        }

        console.error("Resume upload error:", error)
        return res.status(500).json({ message: "Unable to receive the resume upload." })
    })
}
