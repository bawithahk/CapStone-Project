const Message = require("../models/Message");
const Channel = require("../models/Channel");

// Send message
exports.sendMessage = async (req, res) => {
  const { content } = req.body;
  const { channelId } = req.params;

  const channel = await Channel.findById(channelId);
  if (!channel.members.includes(req.user)) {
    return res.status(403).json({ msg: "Join channel first" });
  }

  const message = await Message.create({
    content,
    sender: req.user,
    channelId,
  });

  res.json(message);
};

// Get messages
exports.getMessages = async (req, res) => {
  const { channelId } = req.params;

  const messages = await Message.find({ channelId })
    .populate("sender", "username")
    .sort({ createdAt: 1 });

  res.json(messages);
};