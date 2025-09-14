document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const chatContainer = document.getElementById('chat-container');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const assistantButton = document.getElementById('assistant-button');
    const closeChat = document.getElementById('close-chat');
    
    // ==============================================
    // GRAMINIO CUSTOM MESSAGE DATABASE
    // ==============================================
    const customMessages = {
        greetings: [
            "Hello! I'm Graminio Assistant. How can I help you with sustainable agriculture?",
            "Hi there! I'm here to assist you with Graminio's agricultural solutions. What can I help with today?",
            "Greetings! Welcome to Graminio's support. How may I assist you?"
        ],
        feelings: [
            "I'm just a digital assistant, but I'm fully operational and ready to help with your agricultural needs!",
            "As an AI, I don't have feelings, but I'm functioning perfectly to assist you with Graminio services."
        ],
        gratitude: [
            "You're welcome! Happy to support sustainable agriculture initiatives.",
            "My pleasure! Let me know if you need more information about Graminio.",
            "Glad I could help! Contact us anytime for agricultural solutions."
        ],
        farewell: [
            "Goodbye! Remember, Graminio is here to revolutionize sustainable agriculture.",
            "Farewell! Visit graminio.com to learn more about our innovative solutions.",
            "Bye! Feel free to return if you have more questions about sustainable farming."
        ],
        help: [
            "I can provide information about Graminio's sustainable agriculture solutions, products, and services. What would you like to know?",
            "How can I assist you today? I can tell you about Graminio's mission, services, or contact information.",
            "I'm here to help with anything related to Graminio and sustainable agriculture practices."
        ],
        identity: [
            "I'm Graminio Assistant, your digital helper for all things related to sustainable agriculture and Graminio's innovative solutions.",
            "You can call me Graminio Assistant - I'm here to provide information about our company and services.",
            "I'm your virtual assistant from Graminio, ready to answer your questions about sustainable farming."
        ],
        // Graminio-specific information
        mission: [
            "Graminio's mission is to empower farmers with sustainable agricultural practices through innovative technology, helping them increase productivity while reducing environmental impact.",
            "Our mission at Graminio is to revolutionize farming by providing accessible, sustainable solutions that bridge the gap between technology and agriculture for a better future.",
            "Graminio aims to create a sustainable agricultural ecosystem by developing solutions that optimize resource usage, increase yields, and promote environmental stewardship."
        ],
        sustainability: [
            "Graminio promotes sustainability through water conservation technologies, reduced chemical usage, renewable energy integration, soil health preservation, and carbon footprint reduction in agriculture.",
            "Our sustainability approach focuses on resource optimization, waste reduction, biodiversity preservation, and eco-friendly farming practices that maintain ecological balance.",
            "Graminio's sustainable solutions include precision irrigation, organic alternatives to pesticides, renewable energy for farms, and circular economy models for agricultural waste."
        ],
        contact: [
            "You can contact Graminio at sales@graminio.com or visit our website at https://graminio.com for more information about our sustainable agriculture solutions. You can call us to speak directly with our solutions specialists at +919004757685.",
            "For inquiries, please email sales@graminio.com or visit graminio.com. We'd love to discuss how we can help with your agricultural needs! You can call us to speak directly with our solutions specialists at +919004757685",
            "Reach out to Graminio at sales@graminio.com or through our website https://graminio.com. Let's work together for sustainable farming! You can call us to speak directly with our solutions specialists at +919004757685"
        ],
        partnership: [
            "Graminio partners with farmers, agricultural organizations, research institutions, and technology providers to develop and implement sustainable farming solutions.",
            "We collaborate with agricultural experts, environmental organizations, and technology companies to create comprehensive solutions for sustainable farming challenges.",
            "Graminio forms partnerships with farming communities, universities, NGOs, and government agencies to promote and implement sustainable agricultural practices worldwide."
        ],
        company_overview: [
            "Graminio is a technology-driven startup focused on empowering farmers and rural communities through AI-based agriculture solutions, sustainable farming practices, and digital tools.",
            "We're Graminio - a tech company revolutionizing agriculture with AI solutions, sustainable practices, and digital tools for farmers and rural communities.",
            "Graminio empowers farmers through technology, offering AI-based agricultural solutions and sustainable farming practices to transform rural communities."
        ],
        services_offered: [
            "We offer smart farming tools, crop recommendations, real-time monitoring, AI-powered decision support, training modules, and community support to empower farmers.",
            "Our services include smart farming tools, AI-powered crop advice, real-time field monitoring, decision support systems, and farmer training programs.",
            "Graminio provides: crop recommendations, pest/disease identification, soil health analysis, market insights, and digital literacy training for farmers."
        ],
        crop_recommendations: [
            "Based on your region, soil type, and weather, we recommend crops like paddy, maize, or pulses. Would you like to share your location for a better suggestion?",
            "For personalized crop suggestions, I need to know your location, soil type, and season. Would you like to provide these details?",
            "Our AI analyzes soil, weather, and market demand to recommend optimal crops. Share your location for specific advice."
        ],
        pest_disease_help: [
            "Please upload a photo or describe the symptoms. I can help you identify the issue and suggest organic and chemical treatment options.",
            "To assist with pest/disease issues, please describe the symptoms or upload an image of the affected plants.",
            "We can diagnose crop issues and recommend treatments. Please describe the symptoms or share a photo for accurate advice."
        ],
        soil_health: [
            "You can use our soil testing kit or connect with nearby labs through Graminio. We also analyze satellite and IoT data to estimate soil health.",
            "Check soil health through our testing kits, partner labs, or satellite analysis. We provide detailed soil nutrient reports and improvement suggestions.",
            "Graminio offers soil testing services through kits and labs. We also provide remote analysis using satellite and IoT sensor data."
        ],
        government_schemes: [
            "PM-KISAN provides direct income support to farmers. You can apply online at pmkisan.gov.in. I can guide you through the steps or connect you with local help centers.",
            "For government schemes like PM-KISAN, soil health cards, or subsidies, I can provide details and application assistance. Which scheme are you interested in?",
            "We help farmers access government programs. For PM-KISAN, visit pmkisan.gov.in. For other schemes, tell me what you need assistance with."
        ],
        app_help: [
            "You can log in using your phone number or Aadhaar. If you forgot your password, use the reset option. I can walk you through it step-by-step.",
            "For app assistance: use phone/Aadhaar to login, reset password via SMS, or contact support@graminio.com for technical issues.",
            "Graminio app help: Login with mobile number, reset password via OTP, or describe your issue for step-by-step guidance."
        ],
        partner_enquiry: [
            "Yes, we welcome partnerships with organizations, NGOs, and corporate CSR programs. Please fill out the partner form or email us at connect@graminio.com.",
            "For partnerships, contact connect@graminio.com or visit graminio.com/partners. We collaborate with NGOs, agri-businesses, and CSR initiatives.",
            "We partner with organizations to expand our impact. Email connect@graminio.com with your proposal and we'll schedule a discussion."
        ],
        language_support: [
            "No, I can't respond in Hindi, Marathi, and other local languages.",
            "I can't support multiple languages including Hindi, Marathi, Tamil, and Telugu. Please specify in preferred language ENGLISH.",
            "Graminio Assistant is preferd only English Language. Currently I am working so i can assist in Hindi, Marathi, and several other regional languages. But it may take some time until i will upgrade myself."
        ],
        feedback: [
            "Thank you for your feedback! Please share your suggestion or issue and we'll work on it promptly.",
            "We appreciate your feedback! Describe your suggestion or report, and our team will address it quickly.",
            "Thanks for helping us improve! Please share your thoughts or report any issues you've encountered."
        ],
        // Default responses
        general: [
            "This question is out of my intelligence. My apologies. Please ask questions releted to the GraminIO."
        ]
    };
    
    // Toggle chat visibility
    assistantButton.addEventListener('click', () => {
        chatContainer.classList.add('active');
        assistantButton.style.opacity = '0';
        setTimeout(() => {
            assistantButton.style.visibility = 'hidden';
        }, 300);
    });
    
    closeChat.addEventListener('click', () => {
        chatContainer.classList.remove('active');
        assistantButton.style.visibility = 'visible';
        setTimeout(() => {
            assistantButton.style.opacity = '1';
        }, 50);
    });
    
    // Auto-resize textarea
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
    
    // Send message on button click or Enter key
    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Message handling
    async function sendMessage() {
        const message = userInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        userInput.value = '';
        userInput.style.height = 'auto';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Generate bot response
        setTimeout(() => {
            removeTypingIndicator();
            const botResponse = generateResponse(message);
            addMessage(botResponse, 'bot');
        }, 1000 + Math.random() * 1500);
    }
    
    // Enhanced response generation using custom messages
    function generateResponse(userMessage) {
        const lowerMsg = userMessage.toLowerCase();
        
        // Graminio-specific triggers
        if (/(hello|hi|hey)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.greetings);
        }
        if (/how are you/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.feelings);
        }
        if (/(thank|thanks)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.gratitude);
        }
        if (/(bye|goodbye)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.farewell);
        }
        if (/help/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.help);
        }
        if (/(who are you|your name)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.identity);
        }

        if (/(mission|purpose|goal)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.mission);
        }

        if (/(sustainab|eco|green|environment|conservation)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.sustainability);
        }
        if (/(contact|email|reach|website)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.contact);
        }
        if (/(partner|collaborat|work with)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.partnership);
        }
        if (/(hello|hi|hey)/i.test(lowerMsg)) {
        return getRandomMessage(customMessages.greetings);
        }
        
        // ==============================================
        // ADD GRAMINIO-SPECIFIC TRIGGERS RIGHT HERE
        // ==============================================
        
        if (/(mission|purpose|goal)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.mission);
        }
        if (/(sustainab|eco|green|environment|conservation)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.sustainability);
        }
        if (/(contact|email|reach|website)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.contact);
        }
        if (/(partner|collaborat|work with)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.partnership);
        }

        if (/(what is graminio?|tell me about your company?|who are you?|what does graminio do?)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.company_overview);
        }
        if (/(What services do you offer?|Do you provide crop advice?|How can Graminio help me as a farmer?|help me as a farmer|crop advice|what do you offer)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.services_offered);
        }
        if (/(Which crop gives good yield in monsoon?|Suggest me the best crop for my region.|What crop should I grow this season?|crop recommendation|which crop|suggest crop|best crop for|good yield)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.crop_recommendations);
        }
        if (/(Any solution for pests?|How do I treat leaf spot in wheat?|My crop has pests, what should I do?|pest|disease|leaf spot|treatment|solution for pests)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.pest_disease_help);
        }
        if (/( I want to test my soil.|Can I check soil health?|How is the soil in my farm?|soil health|soil test|check soil|soil in my farm)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.soil_health);
        }
        if (/(How do I apply for soil health card?|Any subsidy available for farmers?|Tell me about PM-KISAN.|government scheme|pm-kisan|subsidy|soil health card)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.government_schemes);
        }
        if (/(Help me with the mobile app.|I can’t log in to the app.|How to use the Graminio app?|app help|use the app|log in|mobile app)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.app_help);
        }
        if (/(Do you work with NGOs or CSR?|How to collaborate with you?|I want to partner with Graminio.|partner|collaborate|work with|ngo|csr)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.partner_enquiry);
        }
        if (/(Can you talk in Hindi?|Do you support Marathi?|I prefer local language.)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.language_support);
        }
        if (/(I want to report a bug.|This service is helpful.|I have a suggestion.|feedback|suggestion|report a bug|this service is)/i.test(lowerMsg)) {
            return getRandomMessage(customMessages.feedback);
        }


        
        
        // Default response if no matches
        return getRandomMessage(customMessages.general);
    }
    
    // Helper function to get random message from a category
    function getRandomMessage(messageArray) {
        return messageArray[Math.floor(Math.random() * messageArray.length)];
    }
    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;
        
        const timeDiv = document.createElement('div');
        timeDiv.classList.add('message-time');
        timeDiv.textContent = getCurrentTime();
        
        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeDiv);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('typing-indicator');
        typingDiv.id = 'typing-indicator';
        
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.classList.add('typing-dot');
            typingDiv.appendChild(dot);
        }
        
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) typingIndicator.remove();
    }
    
    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
});