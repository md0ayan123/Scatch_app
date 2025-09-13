const express = require('express');
const router = express.Router();
const upload = require('../config/multer-config');
const sharp = require('sharp');
const productModel = require('../models/product-model');

router.post('/create', upload.single('image'), async function(req, res) {
  try {
    // Destructure the body inputs
    let { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;
    
    // Input validation (you can adjust the checks based on your requirements)
    if (!name || !price || !discount) {
      req.flash('error', 'Please provide all required fields');
      return res.redirect('/owners/admin');
    }
    
    // Check if the image file exists
    if (!req.file) {
        
      req.flash('error', 'Please upload an image');
      return res.redirect('/owners/admin');
    }

    // Resize the image to reduce size before saving
    const resizedImage = await sharp(req.file.buffer)
      .resize({ width: 300,height:300,objectFit:"fill" }) // Resize to a width of 300px (adjust as needed)
      .toBuffer(); // Convert the resized image back to buffer

    // Create the product document in the database
    let product = await productModel.create({
      image: resizedImage, // Save the resized image
      name,
      price,
      discount,
      bgcolor,
      panelcolor,
      textcolor
    });

    // Flash success message and redirect
    req.flash('success', 'Product created successfully');
    res.redirect('/shop');
  } catch (err) {
//     console.log('MIME Type:', req.file.mimetype);
// console.log('Buffer:', req.file.buffer);
    // Log the error and show flash message
    console.error('Error creating product: ', err);
    req.flash('error', 'Something went wrong while creating the product');
    res.redirect('/owners/admin');
  }
});

module.exports = router;
