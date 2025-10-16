// Greek Learning Chat Application
class GreekChatApp {
    constructor() {
        this.apiEndpoint = 'https://b23sa0d8u1afzhrw.us-east-1.aws.endpoints.huggingface.cloud/completion';
        this.conversationHistory = this.loadConversationHistory();
        this.customSystemPrompt = this.loadSystemPrompt();
        this.maxTokens = this.loadMaxTokens();
        this.totalTokensUsed = this.loadTotalTokens();
        this.isLoading = false;
        
        this.initializeEventListeners();
        this.displayConversationHistory();
        this.loadSystemPromptToUI();
        this.updateUsageStats();
    }

    initializeEventListeners() {
        const messageInput = document.getElementById('message-input');
        const sendButton = document.getElementById('send-button');
        const clearChatButton = document.getElementById('clear-chat');
        const exportChatButton = document.getElementById('export-chat');
        const toggleConfigButton = document.getElementById('toggle-system-prompt');
        const resetAllConfigButton = document.getElementById('reset-all-config');
        const flushMemoryButton = document.getElementById('flush-memory');
        const clearConversationButton = document.getElementById('clear-conversation');
        const systemPromptInput = document.getElementById('system-prompt-input');
        const tokenSlider = document.getElementById('token-slider');
        const quickActions = document.querySelectorAll('.quick-action');

        // Send message on button click
        sendButton.addEventListener('click', () => this.sendMessage());

        // Send message on Enter key (but allow Shift+Enter for new lines)
        messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Clear chat
        clearChatButton.addEventListener('click', () => this.clearChat());

        // Export chat
        exportChatButton.addEventListener('click', () => this.exportChat());

        // Toggle config panel
        toggleConfigButton.addEventListener('click', () => this.toggleConfigPanel());

        // Reset all config
        resetAllConfigButton.addEventListener('click', () => this.resetAllConfig());

        // Flush memory
        flushMemoryButton.addEventListener('click', () => this.flushMemory());

        // Clear conversation
        clearConversationButton.addEventListener('click', () => this.clearConversation());

        // Save system prompt on input
        systemPromptInput.addEventListener('input', () => this.saveSystemPrompt());

        // Token slider
        tokenSlider.addEventListener('input', () => this.updateMaxTokens());

        // Quick actions
        quickActions.forEach(button => {
            button.addEventListener('click', () => {
                const action = button.textContent.trim();
                messageInput.value = action;
                this.sendMessage();
            });
        });

        // Auto-resize textarea
        messageInput.addEventListener('input', () => {
            messageInput.style.height = 'auto';
            messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
        });
    }

    async sendMessage() {
        const messageInput = document.getElementById('message-input');
        const message = messageInput.value.trim();

        if (!message || this.isLoading) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        messageInput.value = '';
        messageInput.style.height = 'auto';

        // Show typing indicator
        this.showTypingIndicator();

        try {
            // Prepare conversation context for the API
            const conversationContext = this.buildConversationContext(message);
            
            // Call Hugging Face API with streaming
            const response = await this.callHuggingFaceAPI(conversationContext);
            
            // Hide typing indicator
            this.hideTypingIndicator();
            
            // Save conversation (streaming message is already added to history)
            this.saveConversationHistory();
            
        } catch (error) {
            console.error('Error in chat:', error);
            this.hideTypingIndicator();
            this.addMessage('I apologize, but I encountered an issue. However, I can still help you with Greek language learning! Try asking about vocabulary, grammar, or culture.', 'assistant');
        }
    }

    buildConversationContext(userMessage) {
        // Build context from recent conversation history
        const recentHistory = this.conversationHistory.slice(-6); // Last 6 messages (3 exchanges)
        
        // Use custom system prompt or default
        let context = this.customSystemPrompt || "You are a helpful Greek language learning assistant. Answer the student's question directly and concisely. ";
        if (!this.customSystemPrompt) {
            context += "If asked about Greek, include Greek text when relevant. Keep responses focused and helpful.\n\n";
        } else {
            context += "\n\n";
        }
        
        // Add recent conversation context more carefully
        if (recentHistory.length > 0) {
            context += "Recent conversation:\n";
            recentHistory.forEach(msg => {
                context += `${msg.role === 'user' ? 'Student' : 'Assistant'}: ${msg.content}\n`;
            });
            context += "\n";
        }
        
        context += `Student: ${userMessage}\nAssistant:`;
        
        return context;
    }

    async callHuggingFaceAPI(prompt) {
        try {
            const response = await fetch(this.apiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: prompt,
                    max_tokens: this.maxTokens,
                    temperature: 0.7,
                    top_p: 0.9,
                    stream: true,
                    stop: ["Student:", "Assistant:", "\n\nStudent:", "\n\nAssistant:"]
                })
            });

            if (!response.ok) {
                console.error(`API request failed: ${response.status}`);
                console.log('Using fallback response system');
                return this.getFallbackResponse(prompt);
            }

            // Handle streaming response
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let fullResponse = '';
            
            // Create a placeholder message for streaming
            const messageId = 'streaming-' + Date.now();
            this.addStreamingMessage(messageId);
            
            try {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    
                    const chunk = decoder.decode(value);
                    const lines = chunk.split('\n');
                    
                    for (const line of lines) {
                        if (line.startsWith('data: ')) {
                            try {
                                const data = JSON.parse(line.slice(6));
                                if (data.content) {
                                    fullResponse += data.content;
                                    this.updateStreamingMessage(messageId, fullResponse);
                                }
                            } catch (e) {
                                // Skip invalid JSON lines
                            }
                        }
                    }
                }
                
                // Finalize the streaming message
                this.finalizeStreamingMessage(messageId, fullResponse);
                this.addTokenUsage(this.estimateTokens(fullResponse));
                return fullResponse;
                
            } catch (error) {
                console.error('Streaming error:', error);
                this.removeStreamingMessage(messageId);
                return this.getFallbackResponse(prompt);
            }
        } catch (error) {
            console.error('Network error:', error);
            return this.getFallbackResponse(prompt);
        }
    }

    getFallbackResponse(userMessage) {
        // Provide helpful responses when the API is not available
        console.log('Generating fallback response for:', userMessage);
        const lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! I'm your Greek learning assistant. While the AI service is temporarily unavailable, I can still help you with basic Greek language information. What would you like to know about Greek?";
        }
        
        if (lowerMessage.includes('grammar') || lowerMessage.includes('grammatical')) {
            return "Greek grammar can be complex but fascinating! Here are some basics:\n\n• Greek has three genders: masculine (αρσενικό), feminine (θηλυκό), and neuter (ουδέτερο)\n• Articles change based on gender, number, and case\n• Verbs conjugate based on person, number, tense, mood, and voice\n\nWould you like me to explain any specific aspect of Greek grammar?";
        }
        
        if (lowerMessage.includes('vocabulary') || lowerMessage.includes('words')) {
            return "Here are some essential Greek vocabulary words:\n\n• Γεια σας (Yia sas) - Hello (formal)\n• Ευχαριστώ (Efharisto) - Thank you\n• Παρακαλώ (Parakalo) - Please/You're welcome\n• Ναι (Ne) - Yes\n• Όχι (Ochi) - No\n• Σπίτι (Spiti) - House\n• Νερό (Nero) - Water\n\nWhat specific vocabulary would you like to learn?";
        }
        
        if (lowerMessage.includes('translate') || lowerMessage.includes('translation')) {
            return "I'd be happy to help with Greek translations! Here are some common phrases:\n\n• Good morning - Καλημέρα (Kalimera)\n• Good evening - Καλησπέρα (Kalispera)\n• How are you? - Πώς είστε; (Pos iste?)\n• I don't understand - Δεν καταλαβαίνω (Den katalaveno)\n\nWhat would you like me to translate?";
        }
        
        if (lowerMessage.includes('culture') || lowerMessage.includes('cultural')) {
            return "Greek culture is rich and ancient! Here are some interesting facts:\n\n• Greece is the birthplace of democracy\n• Greek mythology has influenced Western culture\n• Traditional Greek food includes moussaka, souvlaki, and baklava\n• Greeks celebrate Easter as the most important holiday\n• The Greek alphabet is the basis for many modern alphabets\n\nWhat aspect of Greek culture interests you most?";
        }
        
        // Default response
        console.log('Using default fallback response');
        return `I understand you're asking about "${userMessage}". While the AI service is temporarily unavailable, I can still help you with Greek language learning! 

Here are some topics I can assist with:
• Basic Greek vocabulary and phrases
• Grammar explanations
• Cultural information about Greece
• Translation help
• Learning tips and strategies

What specific aspect of Greek would you like to explore?`;
    }

    addStreamingMessage(messageId) {
        const chatMessages = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.id = messageId;
        messageDiv.className = 'message-bubble flex items-start space-x-3';
        
        messageDiv.innerHTML = `
            <div class="w-8 h-8 glass rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-robot text-blue-400 text-sm"></i>
            </div>
            <div class="glass rounded-2xl p-4 max-w-[80%]">
                <p class="text-white">
                    <span id="${messageId}-content">Thinking...</span>
                    <span id="${messageId}-cursor" class="streaming-cursor text-blue-400">|</span>
                </p>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    cleanResponse(response) {
        // Remove any hallucinated conversation turns
        let cleaned = response;
        
        // Remove patterns like "Student: ... Assistant: ..."
        cleaned = cleaned.replace(/\n\nStudent:.*$/s, '');
        cleaned = cleaned.replace(/\nStudent:.*$/s, '');
        cleaned = cleaned.replace(/\n\nAssistant:.*$/s, '');
        cleaned = cleaned.replace(/\nAssistant:.*$/s, '');
        
        // Remove any trailing conversation patterns
        cleaned = cleaned.replace(/\n\n.*Student:.*$/s, '');
        cleaned = cleaned.replace(/\n.*Student:.*$/s, '');
        
        return cleaned.trim();
    }

    updateStreamingMessage(messageId, content) {
        const contentElement = document.getElementById(messageId + '-content');
        const cursorElement = document.getElementById(messageId + '-cursor');
        
        if (contentElement) {
            const cleanedContent = this.cleanResponse(content);
            contentElement.textContent = this.formatResponse(cleanedContent);
            // Keep cursor visible during streaming
            if (cursorElement) {
                cursorElement.style.display = 'inline';
            }
        }
        
        // Auto-scroll to bottom
        const chatMessages = document.getElementById('chat-messages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    finalizeStreamingMessage(messageId, content) {
        const contentElement = document.getElementById(messageId + '-content');
        const cursorElement = document.getElementById(messageId + '-cursor');
        
        if (contentElement) {
            const cleanedContent = this.cleanResponse(content);
            contentElement.textContent = this.formatResponse(cleanedContent);
        }
        
        // Hide cursor when done
        if (cursorElement) {
            cursorElement.style.display = 'none';
        }
        
        // Add to conversation history
        this.conversationHistory.push({
            content: this.cleanResponse(content),
            role: 'assistant',
            timestamp: new Date().toISOString()
        });
    }

    removeStreamingMessage(messageId) {
        const messageElement = document.getElementById(messageId);
        if (messageElement) {
            messageElement.remove();
        }
    }

    addMessage(content, role) {
        const chatMessages = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-bubble flex items-start space-x-3';
        
        if (role === 'user') {
            messageDiv.innerHTML = `
                <div class="flex-1"></div>
                <div class="flex items-start space-x-3 flex-row-reverse max-w-[80%]">
                    <div class="w-8 h-8 glass rounded-full flex items-center justify-center flex-shrink-0 ml-3">
                        <i class="fas fa-user text-green-400 text-sm"></i>
                    </div>
                    <div class="glass rounded-2xl p-4 flex-1">
                        <p class="text-white">${this.escapeHtml(content)}</p>
                    </div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="w-8 h-8 glass rounded-full flex items-center justify-center flex-shrink-0">
                    <i class="fas fa-robot text-blue-400 text-sm"></i>
                </div>
                <div class="glass rounded-2xl p-4 max-w-[80%]">
                    <p class="text-white">${this.formatResponse(content)}</p>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add to conversation history
        this.conversationHistory.push({
            content: content,
            role: role,
            timestamp: new Date().toISOString()
        });
    }

    formatResponse(content) {
        // Format the response to handle Greek text and improve readability
        return this.escapeHtml(content)
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showTypingIndicator() {
        document.getElementById('typing-indicator').classList.remove('hidden');
        const chatMessages = document.getElementById('chat-messages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        document.getElementById('typing-indicator').classList.add('hidden');
    }

    loadConversationHistory() {
        try {
            const saved = localStorage.getItem('greek-chat-history');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading conversation history:', error);
            return [];
        }
    }

    saveConversationHistory() {
        try {
            localStorage.setItem('greek-chat-history', JSON.stringify(this.conversationHistory));
        } catch (error) {
            console.error('Error saving conversation history:', error);
        }
    }

    displayConversationHistory() {
        const chatMessages = document.getElementById('chat-messages');
        
        // Clear existing messages except welcome message
        const welcomeMessage = chatMessages.querySelector('.message-bubble');
        chatMessages.innerHTML = '';
        chatMessages.appendChild(welcomeMessage);
        
        // Display conversation history
        this.conversationHistory.forEach(msg => {
            this.addMessageToDOM(msg.content, msg.role);
        });
    }

    addMessageToDOM(content, role) {
        const chatMessages = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-bubble flex items-start space-x-3';
        
        if (role === 'user') {
            messageDiv.innerHTML = `
                <div class="flex-1"></div>
                <div class="flex items-start space-x-3 flex-row-reverse max-w-[80%]">
                    <div class="w-8 h-8 glass rounded-full flex items-center justify-center flex-shrink-0 ml-3">
                        <i class="fas fa-user text-green-400 text-sm"></i>
                    </div>
                    <div class="glass rounded-2xl p-4 flex-1">
                        <p class="text-white">${this.escapeHtml(content)}</p>
                    </div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="w-8 h-8 glass rounded-full flex items-center justify-center flex-shrink-0">
                    <i class="fas fa-robot text-blue-400 text-sm"></i>
                </div>
                <div class="glass rounded-2xl p-4 max-w-[80%]">
                    <p class="text-white">${this.formatResponse(content)}</p>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat history? This action cannot be undone.')) {
            this.conversationHistory = [];
            this.saveConversationHistory();
            this.displayConversationHistory();
        }
    }

    exportChat() {
        const chatData = {
            timestamp: new Date().toISOString(),
            conversation: this.conversationHistory,
            totalMessages: this.conversationHistory.length,
            systemPrompt: this.customSystemPrompt
        };

        const dataStr = JSON.stringify(chatData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `greek-chat-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    // System Prompt Management
    toggleSystemPromptPanel() {
        const panel = document.getElementById('system-prompt-panel');
        const button = document.getElementById('toggle-system-prompt');
        
        if (panel.classList.contains('hidden')) {
            panel.classList.remove('hidden');
            button.classList.add('bg-white/10');
        } else {
            panel.classList.add('hidden');
            button.classList.remove('bg-white/10');
        }
    }

    loadSystemPrompt() {
        try {
            const saved = localStorage.getItem('greek-chat-system-prompt');
            return saved || '';
        } catch (error) {
            console.error('Error loading system prompt:', error);
            return '';
        }
    }

    saveSystemPrompt() {
        const input = document.getElementById('system-prompt-input');
        this.customSystemPrompt = input.value;
        
        try {
            localStorage.setItem('greek-chat-system-prompt', this.customSystemPrompt);
        } catch (error) {
            console.error('Error saving system prompt:', error);
        }
    }

    loadSystemPromptToUI() {
        const input = document.getElementById('system-prompt-input');
        if (input) {
            input.value = this.customSystemPrompt;
        }
    }

    resetSystemPrompt() {
        this.customSystemPrompt = '';
        const input = document.getElementById('system-prompt-input');
        if (input) {
            input.value = '';
        }
        
        try {
            localStorage.removeItem('greek-chat-system-prompt');
        } catch (error) {
            console.error('Error resetting system prompt:', error);
        }
    }

    // Enhanced Configuration Management
    toggleConfigPanel() {
        const panel = document.getElementById('config-panel');
        const button = document.getElementById('toggle-system-prompt');
        
        if (panel.classList.contains('hidden')) {
            panel.classList.remove('hidden');
            button.classList.add('bg-white/10');
        } else {
            panel.classList.add('hidden');
            button.classList.remove('bg-white/10');
        }
    }

    loadMaxTokens() {
        try {
            const saved = localStorage.getItem('greek-chat-max-tokens');
            return saved ? parseInt(saved) : 200;
        } catch (error) {
            console.error('Error loading max tokens:', error);
            return 200;
        }
    }

    saveMaxTokens() {
        try {
            localStorage.setItem('greek-chat-max-tokens', this.maxTokens.toString());
        } catch (error) {
            console.error('Error saving max tokens:', error);
        }
    }

    updateMaxTokens() {
        const slider = document.getElementById('token-slider');
        const valueDisplay = document.getElementById('token-value');
        
        this.maxTokens = parseInt(slider.value);
        valueDisplay.textContent = this.maxTokens;
        
        this.saveMaxTokens();
    }

    loadTotalTokens() {
        try {
            const saved = localStorage.getItem('greek-chat-total-tokens');
            return saved ? parseInt(saved) : 0;
        } catch (error) {
            console.error('Error loading total tokens:', error);
            return 0;
        }
    }

    saveTotalTokens() {
        try {
            localStorage.setItem('greek-chat-total-tokens', this.totalTokensUsed.toString());
        } catch (error) {
            console.error('Error saving total tokens:', error);
        }
    }

    updateUsageStats() {
        const totalMessagesElement = document.getElementById('total-messages');
        const totalTokensElement = document.getElementById('total-tokens');
        
        if (totalMessagesElement) {
            totalMessagesElement.textContent = this.conversationHistory.length;
        }
        
        if (totalTokensElement) {
            totalTokensElement.textContent = this.totalTokensUsed.toLocaleString();
        }
    }

    addTokenUsage(tokens) {
        this.totalTokensUsed += tokens;
        this.saveTotalTokens();
        this.updateUsageStats();
    }

    estimateTokens(text) {
        // Rough estimation: 1 token ≈ 4 characters for English/Greek text
        // This is a simplified estimation - actual tokenization varies by model
        return Math.ceil(text.length / 4);
    }

    flushMemory() {
        if (confirm('This will reset the AI\'s conversation context but keep the chat messages visible. Continue?')) {
            // Keep the conversation history for display but reset the context
            this.conversationHistory = this.conversationHistory.filter(msg => msg.role === 'user');
            this.saveConversationHistory();
            
            // Add a system message to indicate memory flush
            this.addMessage('🧠 Memory flushed - AI context reset', 'system');
        }
    }

    clearConversation() {
        if (confirm('This will remove all chat messages. This action cannot be undone. Continue?')) {
            this.conversationHistory = [];
            this.saveConversationHistory();
            this.displayConversationHistory();
            this.updateUsageStats();
        }
    }

    resetAllConfig() {
        if (confirm('This will reset all settings to default values. Continue?')) {
            // Reset system prompt
            this.customSystemPrompt = '';
            const systemPromptInput = document.getElementById('system-prompt-input');
            if (systemPromptInput) {
                systemPromptInput.value = '';
            }
            
            // Reset max tokens
            this.maxTokens = 200;
            const tokenSlider = document.getElementById('token-slider');
            const tokenValue = document.getElementById('token-value');
            if (tokenSlider) {
                tokenSlider.value = 200;
            }
            if (tokenValue) {
                tokenValue.textContent = '200';
            }
            
            // Reset total tokens
            this.totalTokensUsed = 0;
            
            // Save all changes
            this.saveSystemPrompt();
            this.saveMaxTokens();
            this.saveTotalTokens();
            this.updateUsageStats();
        }
    }
}

// Initialize the chat app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new GreekChatApp();
});
