require("dotenv").config();

class ChatModule {
  static async Chat(message) {
    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "user",
                content: message,
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      const data = await response.json();

      return {
        success: true,
        reply: data.choices[0].message.content,
      };
    } catch (err) {
      console.error("Groq Error:", err.message);

      return {
        success: false,
        error: err.message,
      };
    }
  }
}

module.exports = ChatModule;