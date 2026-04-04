const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    duration: Joi.string().allow(""),
    image: Joi.string().allow("", null), 
  }).required(),
});


module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating : Joi.number().required(),
        comment : Joi.string().required()
    }).required()
})

module.exports.bookingSchema = Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    checkIn: Joi.date().required(),
    checkOut: Joi.date().required(),
    guests: Joi.number().min(1).required(),
    specialRequests: Joi.string().allow("", null)
});


