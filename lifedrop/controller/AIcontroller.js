
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const chatWithAI = async (req, res) => {

    try {

        const { messages } = req.body;

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({
                message: "Please provide messages"
            });
        }

        const response = await groq.chat.completions.create({

            model: "openai/gpt-oss-120b",

            messages: [
                {
                    role: "system",
                    content: "You are LifeDrop AI, a helpful assistant for a blood donation management system. Answer questions about blood donation, blood groups, donors and blood banks in simple language. Give general health information only and advise users to consult qualified medical professionals for personal medical decisions."
                },
                ...messages
            ],

            temperature: 0.7,
            max_completion_tokens: 500

        });

        res.status(200).json({
            reply: response.choices[0].message.content
        });

    } catch (error) {

        console.log("AI Error:", error.message);

        res.status(500).json({
            message: "AI response failed"
        });

    }

};

module.exports = { chatWithAI };
