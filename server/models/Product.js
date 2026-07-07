const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    en: { type: String, required: true },
    ar: { type: String, required: true }
  },
  slug: { type: String, required: true, unique: true },
  description: {
    en: { type: String, required: true },
    ar: { type: String, required: true }
  },
  category: {
    type: String,
    enum: ['raw-kernels', 'cosmetic-oil', 'culinary-oil', 'amlou'],
    required: true
  },
  price: { type: Number, required: true },
  comparePrice: { type: Number },
  images: [{ type: String }],
  unit: { type: String, required: true },
  weight: { type: String },
  stock: { type: Number, default: 100 },
  isOrganic: { type: Boolean, default: true },
  isBestSeller: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  originStory: {
    en: String,
    ar: String
  },
  benefits: [{
    en: String,
    ar: String
  }],
  howToUse: {
    en: String,
    ar: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
