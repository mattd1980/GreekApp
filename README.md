# Greek Learning App 🇬🇷

A modern, interactive Greek language learning application with AI-powered chat assistance.

## Features

### 🎯 Interactive Exercises
- **Three difficulty levels**: Beginner, Intermediate, Advanced
- **Multiple question types**: Vocabulary, grammar, translations
- **Real-time scoring** with streak tracking
- **Progress tracking** with visual progress bar

### 🤖 AI Chat Assistant
- **Streaming responses** - See AI responses in real-time
- **Custom system prompts** - Customize AI behavior
- **Persistent memory** - Conversations saved across sessions
- **Configurable token limits** - Control response length
- **Memory management** - Flush AI context or clear chat

### 🎨 Modern Design
- **Glassmorphism UI** - Beautiful frosted glass effects
- **Dark theme** with gradient backgrounds
- **Responsive design** - Works on all devices
- **Smooth animations** and micro-interactions
- **Modern typography** with Poppins font

### ⚙️ Advanced Configuration
- **Token slider** - Adjust AI response length (50-1000 tokens)
- **Usage statistics** - Track messages and token usage
- **Export functionality** - Download chat history
- **Memory controls** - Manage AI conversation context

## Getting Started

### Prerequisites
- A modern web browser
- Python 3.x (for local server)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/GreekApp.git
   cd GreekApp
   ```

2. **Start the local server**
   ```bash
   python3 -m http.server 3000
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Greek Exercises
1. Choose your difficulty level (Beginner/Intermediate/Advanced)
2. Answer 10 interactive questions
3. View your results and try again

### AI Chat
1. Click "Chat with AI" to open the chat interface
2. Ask questions about Greek language, grammar, or culture
3. Use the configuration panel (⚙️) to customize AI behavior
4. Adjust token limits, system prompts, and memory settings

## Configuration Options

### System Prompts
Customize how the AI responds:
- **Default**: Greek learning assistant
- **Pirate Mode**: "You are a pirate who speaks like a pirate"
- **Formal Mode**: "You are a very formal and polite assistant"
- **Creative Mode**: "You are a creative writing assistant"

### Token Limits
- **50 tokens**: Short, concise responses
- **200 tokens**: Balanced responses (default)
- **500 tokens**: Detailed explanations
- **1000 tokens**: Very comprehensive responses

### Memory Management
- **Flush Memory**: Reset AI context while keeping chat visible
- **Clear Chat**: Remove all messages completely

## Technical Details

### Built With
- **HTML5** - Modern semantic markup
- **CSS3** - Advanced styling with Tailwind CSS
- **JavaScript (ES6+)** - Modern JavaScript features
- **Fetch API** - Streaming API communication
- **LocalStorage** - Persistent data storage

### API Integration
- **Hugging Face Endpoint**: `https://b23sa0d8u1afzhrw.us-east-1.aws.endpoints.huggingface.cloud/completion`
- **Llama.cpp Server**: Streaming text generation
- **No authentication required**

### Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## File Structure

```
GreekApp/
├── index.html          # Main exercise page
├── chat.html           # AI chat interface
├── script.js           # Exercise logic
├── chat.js             # Chat functionality
└── README.md           # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- **Tailwind CSS** for the beautiful styling framework
- **Font Awesome** for the icons
- **Hugging Face** for the AI model hosting
- **Greek language community** for inspiration

---

**Happy Learning!** 🇬🇷✨
