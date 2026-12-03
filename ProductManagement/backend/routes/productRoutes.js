import express from "express";
import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";
import { uploadSingleImage } from "../middleware/uploadMiddleware.js";
import { Readable } from "stream";

const router = express.Router();

// CREATE PRODUCT WITH IMAGE
router.post("/", uploadSingleImage, async (req, res) => {
    try {

        let imageUrl = "";
        let imagePublicId = "";

        // Upload image to Cloudinary
        if (req.file) {

            const result = await new Promise((resolve, reject) => {

                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "ProductManagement/products",
                        resource_type: "image"
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                );

                Readable.from(req.file.buffer).pipe(uploadStream);
            });

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        // Save product details and image URL in MongoDB
        const product = new Product({
            ...req.body,
            imageUrl,
            imagePublicId
        });

        const savedProduct = await product.save();

        res.status(201).json({
            message: "Product created successfully",
            product: savedProduct
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET PRODUCT BY ID
router.get("/:id", async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// UPDATE PRODUCT WITH IMAGE
router.put("/:id", uploadSingleImage, async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Update normal product fields
        product.name = req.body.name;
        product.price = req.body.price;
        product.category = req.body.category;
        product.stock = req.body.stock;
        product.availability = req.body.availability;

        // Upload new image if selected
        if (req.file) {

            const result = await new Promise((resolve, reject) => {

                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "ProductManagement/products",
                        resource_type: "image"
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                );

                Readable.from(req.file.buffer).pipe(uploadStream);

            });

            // Delete previous Cloudinary image
            if (product.imagePublicId) {
                await cloudinary.uploader.destroy(product.imagePublicId);
            }

            product.imageUrl = result.secure_url;
            product.imagePublicId = result.public_id;
        }

        const updatedProduct = await product.save();

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }
});

// DELETE PRODUCT
router.delete("/:id", async (req, res) => {
    try {

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Delete image from Cloudinary
        if (product.imagePublicId) {
            await cloudinary.uploader.destroy(product.imagePublicId);
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

export default router;