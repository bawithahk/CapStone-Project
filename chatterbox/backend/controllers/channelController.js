const Channel = require("../models/Channel");
const User = require("../models/User");

// Create channel
exports.createChannel = async (req, res) => {
  const { name, description } = req.body;

  const channel = await Channel.create({
    name,
    description,
    createdBy: req.user,
  });

  res.json(channel);
};

// Get public channels
exports.getChannels = async (req, res) => {
  const channels = await Channel.find();
  res.json(channels);
};

// Join channel
exports.joinChannel = async (req, res) => {
  const { id } = req.params;

  await Channel.findByIdAndUpdate(id, {
    $addToSet: { members: req.user },
  });

  await User.findByIdAndUpdate(req.user, {
    $addToSet: { joinedChannels: id },
  });

  res.json({ msg: "Joined channel" });
};