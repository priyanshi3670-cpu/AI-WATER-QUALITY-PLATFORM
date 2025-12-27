const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  username: {
    type: String,
    required: true,
  }
}, {
  timestamps: true,
});

const CommunityPost = mongoose.model('CommunityPost', postSchema);

module.exports = CommunityPost;
