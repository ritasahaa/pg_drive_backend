require("dotenv");

const cloudinary = require("cloudinary");

  cloudinary.config({ 
    cloud_name: 'dmdvw9fhl', 
    api_key: '278533978163498', 
    api_secret: 'ngNey1WqyWD6yP0hyebzr3fQT3s' // Click 'View Credentials' below to copy your API secret
});

module.exports = cloudinary;
