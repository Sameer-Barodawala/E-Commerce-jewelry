const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // ✅ FIX: Explicitly define 'id' field so MongoDB doesn't drop it
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  material: {
    type: String
  },
  weight: {
    type: String
  }
}, {
  timestamps: true
});

// ✅ Optional: Add virtual to always return id field
productSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    // Ensure id is always present
    if (!ret.id && ret._id) {
      ret.id = ret._id.toString();
    }
    return ret;
  }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;