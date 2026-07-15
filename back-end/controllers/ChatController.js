const ChatModule = require("../modules/ChatModule");

const ChatController = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ message: "the message is empty!" });
    }
    const reply = await ChatModule.Chat(message);

    if (!reply.success) {
      return res.status(500).json({ message: "server Error" });
    }

    console.log("reply :", reply);
    return res.status(200).json(reply);
  } catch (err) {
    console.error("chat controller error:", err);
    res.status(500).json({ message: "Server chat error" });
  }
};

module.exports = { ChatController };

