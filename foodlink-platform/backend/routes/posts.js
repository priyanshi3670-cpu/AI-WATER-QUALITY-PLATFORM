const router = require('express').Router();
let CommunityPost = require('../models/post.model');
const auth = require('../middleware/auth');
let User = require('../models/user.model');


// Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await CommunityPost.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new post
router.post('/', auth, async (req, res) => {
  try {
    const { content } = req.body;
    const user = await User.findById(req.user);


    const newPost = new CommunityPost({
      content,
      author: req.user,
      username: user.username
    });

    const savedPost = await newPost.save();
    res.json(savedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
