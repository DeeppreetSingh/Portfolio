const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Web Dev', 'Digital Media', 'IT & Systems'],
      required: true,
    },
    description: { type: String, required: true },
    tags: [{ type: String }],
    link: { type: String, default: '#' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
