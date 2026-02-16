const OPENAI_API_KEY = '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';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_MODEL = 'gpt-4o-mini';

async function getOpenAIResponse(message) {
    try {
        const response = await fetch(OPENAI_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: OPENAI_MODEL,
                messages: [
                    {role: "system", content: "أنت Quava AI، ذكاء اصطناعي يجيب على كل الأسئلة باللغة العربية الفصحى."},
                    {role: "user", content: message}
                ],
                temperature: 0.7,
                max_tokens: 1000
            })
        });

        if (!response.ok) {
            return `⚠️ خطأ في API: ${response.statusText}`;
        }

        const data = await response.json();
        return data.choices[0].message.content;

    } catch (err) {
        console.error(err);
        return "⚠️ حدث خطأ في الاتصال بـ OpenAI API.";
    }
}

function addMessage(text, isUser = false) {
    const chatArea = document.getElementById('chatArea');
    const div = document.createElement('div');
    div.className = 'message ' + (isUser ? 'user' : 'bot');
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = text.replace(/\n/g, '<br>');
    div.appendChild(content);
    chatArea.appendChild(div);
    chatArea.scrollTop = chatArea.scrollHeight;
}

async function sendMessage() {
    const input = document.getElementById('userInput');
    const question = input.value.trim();
    if (!question) return;

    addMessage(question, true);
    input.value = '';
    document.getElementById('typingIndicator').style.display = 'block';

    const answer = await getOpenAIResponse(question);
    document.getElementById('typingIndicator').style.display = 'none';
    addMessage(answer);
}

document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('userInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});