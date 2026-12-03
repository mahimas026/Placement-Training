import multer from "multer";

const storage = multer.memoryStorage();

const allowFileTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg"
];

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    },
    fileFilter: (req, file, cb) => {
        if (allowFileTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, JPEG and PNG images are allowed."));
        }
    }
});

export const uploadSingleImage = (req, res, next) => {
    upload.single("image")(req, res, (err) => {

        if (err instanceof multer.MulterError) {
            return res.status(400).json({
                message: err.code === "LIMIT_FILE_SIZE"
                    ? "File must be less than or equal to 5MB"
                    : err.message
            });
        }

        if (err) {
            return res.status(400).json({
                message: err.message
            });
        }

        next();
    });
};