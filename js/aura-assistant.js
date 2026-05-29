/* ===================================
   AURA - AI PORTFOLIO ASSISTANT
   Interactive Voice & Chat System
   =================================== */

// AURA Configuration
const AURA_CONFIG = {
    name: 'AURA',
    voice: {
        lang: 'en-US',
        rate: 0.9,
        pitch: 1.1,
        volume: 1.0
    },
    welcomeMessage: "", // Will be set dynamically with time-based greeting
    autoWelcome: true, // Show welcome popup on page load
    welcomeDelay: 1500, // Delay after loading screen (ms)
    
    // Gemini AI Configuration with Multiple API Keys for Redundancy
    gemini: {
        apiKeys: [
            'AIzaSyAb8RN6IVKm9qml76HuFPHkVo3kBG_XafIdi3-Jwk62vhQBKW3A',  // Primary API Key (AURA API 1)
            'AIzaSyAb8RN6J50ieUvzFWCVYM-hZtGsik5eLUjIvUUNu2x_FPmjZ84w'   // Backup API Key (AURA API 2)
        ],
        currentKeyIndex: 0,
        model: 'gemini-1.5-flash',
        apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
        maxRetries: 1,
        timeout: 10000, // 10 seconds
        keyResetTimeout: null // Timer for resetting to primary key
    }
};

// Get time-based greeting
function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    let greeting;
    
    if (hour >= 5 && hour < 12) {
        greeting = "Good morning";
    } else if (hour >= 12 && hour < 17) {
        greeting = "Good afternoon";
    } else if (hour >= 17 && hour < 21) {
        greeting = "Good evening";
    } else {
        greeting = "Good night";
    }
    
    return `Hi there! I'm AURA, Hari's AI assistant. Hari is a Full Stack Developer who builds amazing things with code and AI. To know more about him, click the robot in the About section to chat with me anytime! ${greeting}! Enjoy your visit!`;
}

// Set welcome message with time-based greeting
AURA_CONFIG.welcomeMessage = getTimeBasedGreeting();

// AURA Knowledge Base - Comprehensive Information about Haribalaji
const AURA_KNOWLEDGE = {
    // Personal Information
    personal: {
        name: "Haribalaji Sivakumar",
        nickname: "Hari",
        birthday: "August 25, 2003",
        location: "Erode, Tamil Nadu, India",
        email: "haribalaji2583@gmail.com",
        role: "Full Stack Developer & AI Enthusiast",
        currentCompany: "Cognizant Technology Solutions",
        currentLocation: "Coimbatore, India"
    },

    // Education
    education: {
        degree: "Bachelor of Engineering (B.E.)",
        specialization: "Electronics and Communication Engineering",
        college: "Nandha Engineering College",
        duration: "2021 - 2025",
        cgpa: "8.77",
        grade: "First Class with Distinction",
        hsc: {
            school: "Erode Hindu Kalvi Nilayam Matriculation School",
            year: "2019 - 2021",
            marks: "532/600",
            percentage: "88.6%"
        },
        sslc: {
            school: "Sengunthar Vidhyalaya Matriculation School",
            year: "2018 - 2019",
            marks: "421/500",
            percentage: "84.2%"
        }
    },

    // Skills
    skills: {
        languages: ["HTML5", "CSS3", "JavaScript", "Python", "Java", "SQL"],
        frameworks: ["Bootstrap", "Tailwind CSS", "Spring Boot"],
        databases: ["MySQL", "MongoDB"],
        aiTools: ["ChatGPT", "Claude", "Gemini", "Cline", "GitHub Copilot", "Grammarly"],
        other: ["RDKit", "Flask", "Node.js", "Git", "REST APIs"]
    },

    // Work Experience
    experience: {
        company: "Cognizant Technology Solutions",
        location: "Coimbatore, India",
        duration: "2025 - Present",
        role: "Full Stack Developer",
        projects: [
            {
                name: "RDKit Synthon Search Agent",
                description: "Enterprise-grade chemical informatics platform for drug discovery with AI-powered synthon space generation",
                technologies: ["Python", "Flask", "RDKit", "AI/ML"],
                achievements: [
                    "Achieved 97.8% accuracy in reaction classification systems",
                    "Optimized performance with 240x speedup through intelligent caching",
                    "Developed web-based cheminformatics platform"
                ]
            },
            {
                name: "Deep-foci-qc Plugin",
                description: "End-to-end QC platform for fluorescence microscopy images with Claude AI reasoning",
                technologies: ["Python", "Claude AI", "MCP", "Node.js"],
                achievements: [
                    "Integrated 57 classical image quality metrics",
                    "Implemented AI-powered image analysis",
                    "Created comprehensive QC workflow"
                ]
            },
            {
                name: "Mass Spectrum QC Interpretation Agent",
                description: "AI-powered, GxP-compliant pipeline for automating LC-MS/MS instrument quality control",
                technologies: ["Python", "Streamlit", "AWS Bedrock", "Claude AI"],
                achievements: [
                    "Developed GxP-compliant validation system",
                    "Automated LC-MS/MS QC data interpretation",
                    "Integrated AWS Bedrock for enterprise AI deployment",
                    "Created batch processing with automated PDF reports"
                ]
            }
        ]
    },

    // Personal Projects
    projects: [
        {
            name: "QR Code Scanner",
            type: "Personal",
            description: "A web-based QR code scanner that can scan any QR code and display the encoded information instantly",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        {
            name: "Simon Game",
            type: "Personal",
            description: "An interactive memory game that challenges players to follow increasingly complex color patterns",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        {
            name: "Sticky Notes App",
            type: "Personal",
            description: "A digital sticky notes application with drag-and-drop functionality and local storage",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        {
            name: "Books Key",
            type: "Personal",
            description: "A note-taking application for organizing important information with categorization",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        {
            name: "Image Slider Template",
            type: "Personal",
            description: "A responsive image slider with smooth transitions and navigation controls",
            technologies: ["HTML", "CSS", "JavaScript"]
        }
    ],

    // Certifications
    certifications: [
        "AI + ChatGPT",
        "Generative AI Fundamentals",
        "Modern Java: Java 8 to Java 21",
        "Java Unit Testing (JUnit & Mockito)",
        "n8n - Agents & Automations",
        "Context Engineering Foundation",
        "Cisco Networking",
        "Arduino Workshop",
        "Salesforce Internship",
        "NPTEL Certification",
        "And 10+ more certifications"
    ],

    // Social Links
    social: {
        linkedin: "https://www.linkedin.com/in/haribalaji-s-a78919230/",
        github: "https://github.com/hari782",
        leetcode: "https://leetcode.com/u/Haribalaji_25/"
    }
};

// Response Templates
const AURA_RESPONSES = {
    greeting: [
        "Hello! I'm AURA, Hari's AI assistant. How can I help you today?",
        "Hi there! I'm AURA. What would you like to know about Hari?",
        "Welcome! I'm AURA, here to answer your questions about Hari. What can I tell you?"
    ],
    
    thanks: [
        "You're welcome! Feel free to ask me anything else!",
        "Happy to help! Is there anything else you'd like to know?",
        "My pleasure! Let me know if you have more questions!"
    ],

    unknown: [
        "I'm not sure about that. Could you rephrase your question? I can tell you about Hari's skills, experience, projects, education, or contact information.",
        "Hmm, I don't have information on that. Try asking about his work experience, technical skills, or projects!",
        "I didn't quite understand that. I can help you learn about Hari's background, skills, projects, or how to contact him."
    ],

    goodbye: [
        "Goodbye! Thanks for visiting Haribalaji's portfolio!",
        "See you later! Feel free to come back anytime!",
        "Take care! Hope you found what you were looking for!"
    ]
};

// AURA Class - Main AI Assistant
class AuraAssistant {
    constructor() {
        this.isActive = false;
        this.isSpeaking = false;
        this.chatHistory = [];
        this.synthesis = window.speechSynthesis;
        this.recognition = null;
        this.init();
    }

    init() {
        // Wait for page load
        window.addEventListener('load', () => {
            this.setupVoiceSystem();
            this.preloadVoices(); // Preload voices early
            this.setupChatInterface();
            this.setupRobotInteraction();
            
            // Auto-welcome after loading screen
            if (AURA_CONFIG.autoWelcome) {
                setTimeout(() => {
                    this.autoWelcome();
                }, AURA_CONFIG.welcomeDelay);
            }
        });
    }

    // Setup Voice System
    setupVoiceSystem() {
        // Check if speech synthesis is supported
        if (!this.synthesis) {
            console.warn('Speech synthesis not supported');
            return;
        }

        // Get available voices
        this.voices = this.synthesis.getVoices();
        if (this.voices.length === 0) {
            this.synthesis.addEventListener('voiceschanged', () => {
                this.voices = this.synthesis.getVoices();
                console.log('Voices loaded:', this.voices.length);
            });
        }
    }

    // Preload and warm-up speech synthesis
    preloadVoices() {
        if (!this.synthesis) return;

        // Force voice loading
        const loadVoices = () => {
            this.voices = this.synthesis.getVoices();
            if (this.voices.length > 0) {
                console.log('Speech synthesis ready with', this.voices.length, 'voices');
                // Warm-up: speak silent text to initialize the system
                this.warmUpSpeechSynthesis();
            }
        };

        // Try to load voices immediately
        loadVoices();

        // Also listen for voiceschanged event
        if (this.synthesis.addEventListener) {
            this.synthesis.addEventListener('voiceschanged', loadVoices);
        }
    }

    // Warm-up speech synthesis with silent utterance
    warmUpSpeechSynthesis() {
        try {
            const warmUp = new SpeechSynthesisUtterance('');
            warmUp.volume = 0;
            warmUp.rate = 10; // Fast to complete quickly
            this.synthesis.speak(warmUp);
            console.log('Speech synthesis warmed up');
        } catch (error) {
            console.warn('Speech synthesis warm-up failed:', error);
        }
    }

    // Get best female voice
    getBestVoice() {
        // Try to find a female voice with US English
        let voice = this.voices.find(v => 
            v.lang.includes('en-US') && 
            (v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Victoria'))
        );

        // Fallback to any English female voice
        if (!voice) {
            voice = this.voices.find(v => 
                v.lang.includes('en') && 
                (v.name.includes('Female') || v.name.toLowerCase().includes('female'))
            );
        }

        // Fallback to any English voice
        if (!voice) {
            voice = this.voices.find(v => v.lang.includes('en'));
        }

        // Last resort: first available voice
        return voice || this.voices[0];
    }

    // Speak text with AURA's voice
    speak(text, callback) {
        if (!this.synthesis) return;

        // Cancel any ongoing speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        const voice = this.getBestVoice();
        
        if (voice) {
            utterance.voice = voice;
        }
        
        utterance.lang = AURA_CONFIG.voice.lang;
        utterance.rate = AURA_CONFIG.voice.rate;
        utterance.pitch = AURA_CONFIG.voice.pitch;
        utterance.volume = AURA_CONFIG.voice.volume;

        utterance.onstart = () => {
            this.isSpeaking = true;
            this.animateRobotSpeaking(true);
        };

        utterance.onend = () => {
            this.isSpeaking = false;
            this.animateRobotSpeaking(false);
            if (callback) callback();
        };

        utterance.onerror = (error) => {
            console.error('Speech error:', error);
            this.isSpeaking = false;
            this.animateRobotSpeaking(false);
        };

        this.synthesis.speak(utterance);
    }

    // Auto-welcome message
    autoWelcome() {
        // Check if loading screen is hidden
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            // Wait for loading screen to hide
            setTimeout(() => this.autoWelcome(), 500);
            return;
        }

        // Show stunning welcome popup
        this.showWelcomePopup();
    }

    // Show stunning welcome popup
    showWelcomePopup() {
        // Create popup backdrop
        const backdrop = document.createElement('div');
        backdrop.className = 'aura-welcome-backdrop';
        backdrop.id = 'aura-welcome-backdrop';

        // Create popup container
        const popup = document.createElement('div');
        popup.className = 'aura-welcome-popup';
        popup.id = 'aura-welcome-popup';
        popup.innerHTML = `
            <!-- Close Button -->
            <button class="aura-popup-close" id="aura-popup-close" aria-label="Close popup">
                <i class="fas fa-times"></i>
            </button>

            <!-- Floating Particles Background -->
            <div class="aura-popup-particles">
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
            </div>

            <!-- Animated Robot Avatar -->
            <div class="aura-popup-robot">
                <div class="robot-glow"></div>
                <div class="robot-avatar">
                    <div class="robot-head">
                        <div class="robot-antenna"></div>
                        <div class="robot-eyes">
                            <div class="robot-eye left"></div>
                            <div class="robot-eye right"></div>
                        </div>
                        <div class="robot-mouth"></div>
                    </div>
                    <div class="robot-body">
                        <div class="robot-chest-light"></div>
                    </div>
                </div>
            </div>

            <!-- Divider Line -->
            <div class="aura-popup-divider"></div>

            <!-- Welcome Text -->
            <div class="aura-popup-content">
                <h1 class="aura-popup-title">Welcome to Hari's Portfolio!</h1>
                <p class="aura-popup-subtitle">I'm AURA, your AI assistant</p>
            </div>

            <!-- Main Action Button -->
            <button class="aura-popup-button" id="aura-hear-greeting">
                <span class="button-icon">🔊</span>
                <span class="button-text">Click Here to Hear My Greeting</span>
                <div class="button-glow"></div>
                <div class="button-ripple"></div>
            </button>

            <!-- Skip Button -->
            <button class="aura-popup-skip" id="aura-skip-greeting">
                Skip for Now
            </button>

            <!-- Sound Wave Visualization (shows when speaking) -->
            <div class="aura-sound-waves" id="aura-sound-waves">
                <div class="wave"></div>
                <div class="wave"></div>
                <div class="wave"></div>
                <div class="wave"></div>
                <div class="wave"></div>
            </div>
        `;

        // Append to body
        document.body.appendChild(backdrop);
        document.body.appendChild(popup);

        // Trigger entrance animation
        setTimeout(() => {
            backdrop.classList.add('show');
            popup.classList.add('show');
        }, 100);

        // DYNAMIC FIX: Apply/remove 320px styles based on window width
        const apply320pxFix = () => {
            const robotEyes = popup.querySelector('.robot-eyes');
            const robotMouth = popup.querySelector('.robot-mouth');
            
            if (window.innerWidth <= 320) {
                // Apply fix for 320px screens
                if (robotEyes) {
                    robotEyes.style.setProperty('transform', 'translateY(-10px)', 'important');
                    robotEyes.style.setProperty('padding', '0 6px', 'important');
                }
                if (robotMouth) {
                    robotMouth.style.setProperty('margin-top', '8px', 'important');
                }
                console.log('✅ 320px fix applied (width:', window.innerWidth + 'px)');
            } else {
                // Remove fix for larger screens (restore defaults)
                if (robotEyes) {
                    robotEyes.style.removeProperty('transform');
                    robotEyes.style.removeProperty('padding');
                }
                if (robotMouth) {
                    robotMouth.style.removeProperty('margin-top');
                }
                console.log('🔄 320px fix removed (width:', window.innerWidth + 'px)');
            }
        };

        // Apply fix initially
        setTimeout(apply320pxFix, 200);

        // Add resize listener for dynamic updates
        let resizeTimeout;
        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(apply320pxFix, 100); // Debounce
        };
        window.addEventListener('resize', handleResize);

        // Cleanup resize listener when popup closes
        const originalClose = this.closeWelcomePopup.bind(this);
        this.closeWelcomePopup = () => {
            window.removeEventListener('resize', handleResize);
            originalClose();
        };

        // Setup event listeners
        this.setupWelcomePopupListeners();
    }

    // Setup welcome popup event listeners
    setupWelcomePopupListeners() {
        const hearButton = document.getElementById('aura-hear-greeting');
        const skipButton = document.getElementById('aura-skip-greeting');
        const closeButton = document.getElementById('aura-popup-close');
        const popup = document.getElementById('aura-welcome-popup');
        const backdrop = document.getElementById('aura-welcome-backdrop');
        const soundWaves = document.getElementById('aura-sound-waves');

        // Close button
        closeButton.addEventListener('click', () => {
            this.closeWelcomePopup();
        });

        // Hear greeting button
        hearButton.addEventListener('click', () => {
            // Add ripple effect
            const ripple = hearButton.querySelector('.button-ripple');
            ripple.style.animation = 'none';
            setTimeout(() => {
                ripple.style.animation = 'ripple 0.6s ease-out';
            }, 10);

            // Show sound waves
            soundWaves.classList.add('active');

            // Disable buttons during speech
            hearButton.disabled = true;
            skipButton.disabled = true;
            hearButton.style.opacity = '0.6';
            skipButton.style.opacity = '0.6';

            // Speak welcome message
            this.speak(AURA_CONFIG.welcomeMessage, () => {
                // After speech ends, close popup
                setTimeout(() => {
                    this.closeWelcomePopup();
                }, 1000);
            });
        });

        // Skip button
        skipButton.addEventListener('click', () => {
            this.closeWelcomePopup();
        });

        // Close on backdrop click (optional)
        backdrop.addEventListener('click', () => {
            this.closeWelcomePopup();
        });
    }

    // Close welcome popup
    closeWelcomePopup() {
        const popup = document.getElementById('aura-welcome-popup');
        const backdrop = document.getElementById('aura-welcome-backdrop');
        const soundWaves = document.getElementById('aura-sound-waves');

        // Stop any ongoing audio immediately
        if (this.synthesis) {
            this.synthesis.cancel();
        }

        // Stop speaking animation
        this.isSpeaking = false;
        this.animateRobotSpeaking(false);

        if (popup && backdrop) {
            // Hide sound waves
            if (soundWaves) {
                soundWaves.classList.remove('active');
            }

            // Fade out
            popup.classList.remove('show');
            backdrop.classList.remove('show');

            // Remove from DOM after animation
            setTimeout(() => {
                if (popup.parentNode) popup.remove();
                if (backdrop.parentNode) backdrop.remove();
            }, 500);
        }
    }

    // Setup Chat Interface
    setupChatInterface() {
        // Create chat container
        const chatContainer = document.createElement('div');
        chatContainer.id = 'aura-chat-container';
        chatContainer.className = 'aura-chat-container';
        chatContainer.innerHTML = `
            <div class="aura-chat-header">
                <div class="aura-chat-title">
                    <span class="aura-status-dot"></span>
                    <span>AURA Assistant</span>
                </div>
                <button class="aura-chat-close" aria-label="Close chat">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="aura-chat-messages" id="aura-chat-messages">
                <div class="aura-message aura-bot">
                    <div class="aura-message-content">
                        ${this.getRandomResponse('greeting')}
                    </div>
                </div>
            </div>
            <div class="aura-chat-input-container">
                <input 
                    type="text" 
                    id="aura-chat-input" 
                    class="aura-chat-input" 
                    placeholder="Ask me anything about Haribalaji..."
                    autocomplete="off"
                />
                <button class="aura-send-btn" id="aura-send-btn" aria-label="Send message">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
            <div class="aura-quick-questions">
                <button class="aura-quick-btn" data-question="What are Hari's skills?">Skills</button>
                <button class="aura-quick-btn" data-question="Tell me about his experience">Experience</button>
                <button class="aura-quick-btn" data-question="What projects has he done?">Projects</button>
                <button class="aura-quick-btn" data-question="How can I contact him?">Contact</button>
            </div>
        `;
        document.body.appendChild(chatContainer);

        // Setup event listeners
        this.setupChatEventListeners();
    }

    // Setup chat event listeners
    setupChatEventListeners() {
        const closeBtn = document.querySelector('.aura-chat-close');
        const sendBtn = document.getElementById('aura-send-btn');
        const input = document.getElementById('aura-chat-input');
        const quickBtns = document.querySelectorAll('.aura-quick-btn');

        closeBtn.addEventListener('click', () => this.toggleChat());
        sendBtn.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const question = btn.dataset.question;
                input.value = question;
                this.sendMessage();
            });
        });
    }

    // Setup robot interaction
    setupRobotInteraction() {
        const robot = document.querySelector('.jarvis-robot');
        if (robot) {
            robot.style.cursor = 'pointer';
            robot.addEventListener('click', () => this.toggleChat());
            
            // Add tooltip
            robot.title = 'Click to chat with AURA';
        }
    }

    // Toggle chat interface
    toggleChat() {
        const chatContainer = document.getElementById('aura-chat-container');
        if (chatContainer) {
            chatContainer.classList.toggle('active');
            this.isActive = chatContainer.classList.contains('active');
            
            if (this.isActive) {
                document.getElementById('aura-chat-input').focus();
            }
        }
    }

    // Send message
    async sendMessage() {
        const input = document.getElementById('aura-chat-input');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Process message with Gemini AI
        try {
            const response = await this.processMessageWithAI(message);
            this.hideTypingIndicator();
            this.addMessage(response.text, 'bot');
            
            // Speak response (clean text for speech - remove HTML and markdown)
            if (response.speak) {
                // Remove HTML tags
                let cleanText = response.text.replace(/<[^>]*>/g, '');
                // Remove markdown formatting symbols
                cleanText = cleanText.replace(/\*\*/g, ''); // Remove **
                cleanText = cleanText.replace(/\*/g, '');   // Remove *
                cleanText = cleanText.replace(/__/g, '');   // Remove __
                cleanText = cleanText.replace(/_/g, '');    // Remove _
                cleanText = cleanText.replace(/##/g, '');   // Remove ##
                cleanText = cleanText.replace(/#/g, '');    // Remove #
                cleanText = cleanText.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1'); // Remove links [text](url) -> text
                cleanText = cleanText.replace(/`/g, '');    // Remove backticks
                cleanText = cleanText.replace(/~/g, '');    // Remove ~
                // Clean up extra spaces
                cleanText = cleanText.replace(/\s+/g, ' ').trim();
                
                this.speak(cleanText);
            }
        } catch (error) {
            console.error('Error processing message:', error);
            this.hideTypingIndicator();
            this.addMessage('Sorry, I encountered an error. Please try again!', 'bot');
        }
    }

    // Add message to chat
    addMessage(text, type) {
        const messagesContainer = document.getElementById('aura-chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `aura-message aura-${type}`;
        messageDiv.innerHTML = `
            <div class="aura-message-content">${text}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Show typing indicator
    showTypingIndicator() {
        const messagesContainer = document.getElementById('aura-chat-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'aura-message aura-bot aura-typing';
        typingDiv.id = 'aura-typing-indicator';
        typingDiv.innerHTML = `
            <div class="aura-message-content">
                <div class="aura-typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Hide typing indicator
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('aura-typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Get current API key with smart rotation
    getCurrentApiKey() {
        const config = AURA_CONFIG.gemini;
        return config.apiKeys[config.currentKeyIndex];
    }

    // Rotate to next API key
    rotateApiKey() {
        const config = AURA_CONFIG.gemini;
        const previousIndex = config.currentKeyIndex;
        
        // Move to next key (circular rotation)
        config.currentKeyIndex = (config.currentKeyIndex + 1) % config.apiKeys.length;
        
        console.log(`🔄 API Key rotated: Key ${previousIndex + 1} → Key ${config.currentKeyIndex + 1}`);
        
        // Schedule reset to primary key after 60 seconds
        this.scheduleKeyReset();
        
        return this.getCurrentApiKey();
    }

    // Schedule reset to primary key
    scheduleKeyReset() {
        const config = AURA_CONFIG.gemini;
        
        // Clear existing timeout
        if (config.keyResetTimeout) {
            clearTimeout(config.keyResetTimeout);
        }
        
        // Set new timeout to reset to primary key after 60 seconds
        config.keyResetTimeout = setTimeout(() => {
            if (config.currentKeyIndex !== 0) {
                config.currentKeyIndex = 0;
                console.log('✅ API Key reset to primary (Key 1)');
            }
            config.keyResetTimeout = null;
        }, 60000); // 60 seconds
    }

    // Check if error is rate limit or quota exceeded
    isRateLimitError(error, response) {
        if (response) {
            // Check HTTP status codes
            if (response.status === 429 || response.status === 403) {
                return true;
            }
        }
        
        // Check error message
        const errorMsg = error.message?.toLowerCase() || '';
        return errorMsg.includes('rate limit') || 
               errorMsg.includes('quota') || 
               errorMsg.includes('429') ||
               errorMsg.includes('403');
    }

    // Process message with Gemini AI (with smart API key rotation)
    async processMessageWithAI(userMessage) {
        // Create system prompt with knowledge base
        const systemPrompt = `You are AURA, an AI assistant for Haribalaji Sivakumar's portfolio website. 
        
Your role is to answer questions about Haribalaji (also called Hari) professionally and accurately.

KNOWLEDGE BASE:
${JSON.stringify(AURA_KNOWLEDGE, null, 2)}

INSTRUCTIONS:
- Answer questions about Hari's skills, experience, projects, education, and contact information
- Be friendly, professional, and concise
- Use HTML formatting for better readability (<br>, <strong>, etc.)
- If asked about something not in the knowledge base, politely say you don't have that information
- Always refer to him as "Hari" or "Haribalaji"
- Keep responses under 150 words unless asked for details

User Question: ${userMessage}`;

        const config = AURA_CONFIG.gemini;
        const maxAttempts = config.apiKeys.length; // Try all available keys
        
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            try {
                const currentKey = this.getCurrentApiKey();
                const keyNumber = config.currentKeyIndex + 1;
                
                console.log(`🔑 Attempting with API Key ${keyNumber}/${config.apiKeys.length}`);
                
                // Call Gemini API
                const response = await fetch(`${config.apiUrl}?key=${currentKey}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: systemPrompt
                            }]
                        }]
                    })
                });

                // Check if response is successful
                if (response.ok) {
                    const data = await response.json();
                    const aiResponse = data.candidates[0].content.parts[0].text;
                    
                    console.log(`✅ Success with API Key ${keyNumber}`);
                    
                    return {
                        text: aiResponse,
                        speak: true
                    };
                }
                
                // Check if it's a rate limit error
                const errorData = await response.json().catch(() => ({}));
                const error = new Error(`API error: ${response.status}`);
                
                if (this.isRateLimitError(error, response)) {
                    console.warn(`⚠️ Rate limit hit on Key ${keyNumber}, trying next key...`);
                    
                    // If not the last attempt, rotate to next key
                    if (attempt < maxAttempts - 1) {
                        this.rotateApiKey();
                        continue; // Try next key
                    }
                }
                
                // If not a rate limit error, throw it
                throw error;

            } catch (error) {
                console.error(`❌ Error with API Key ${config.currentKeyIndex + 1}:`, error);
                
                // If it's a rate limit error and we have more keys to try
                if (this.isRateLimitError(error) && attempt < maxAttempts - 1) {
                    this.rotateApiKey();
                    continue; // Try next key
                }
                
                // If it's the last attempt or not a rate limit error, fall back
                if (attempt === maxAttempts - 1) {
                    console.warn('⚠️ All API keys exhausted, falling back to pattern matching');
                    return this.processMessage(userMessage);
                }
            }
        }
        
        // Final fallback (should rarely reach here)
        console.warn('⚠️ Unexpected error, falling back to pattern matching');
        return this.processMessage(userMessage);
    }

    // Process user message and generate response (FALLBACK)
    processMessage(message) {
        const lowerMessage = message.toLowerCase();

        // Greeting
        if (this.matchesPattern(lowerMessage, ['hello', 'hi', 'hey', 'greetings'])) {
            return {
                text: this.getRandomResponse('greeting'),
                speak: true
            };
        }

        // Thanks
        if (this.matchesPattern(lowerMessage, ['thank', 'thanks', 'appreciate'])) {
            return {
                text: this.getRandomResponse('thanks'),
                speak: true
            };
        }

        // Goodbye
        if (this.matchesPattern(lowerMessage, ['bye', 'goodbye', 'see you', 'later'])) {
            return {
                text: this.getRandomResponse('goodbye'),
                speak: true
            };
        }

        // Name/Introduction - Use full name
        if (this.matchesPattern(lowerMessage, ['your name', 'his name', 'who is he', 'who are you', 'introduce yourself'])) {
            return this.getPersonalResponse(lowerMessage);
        }

        // Skills
        if (this.matchesPattern(lowerMessage, ['skill', 'technology', 'tech', 'programming', 'language', 'what does he know'])) {
            return this.getSkillsResponse(lowerMessage);
        }

        // Experience - IMPROVED MATCHING
        if (this.matchesPattern(lowerMessage, ['experience', 'work', 'job', 'company', 'cognizant', 'tell me about his', 'where does he work', 'current job'])) {
            return this.getExperienceResponse(lowerMessage);
        }

        // Projects
        if (this.matchesPattern(lowerMessage, ['project', 'built', 'created', 'developed', 'what has he done', 'his work'])) {
            return this.getProjectsResponse(lowerMessage);
        }

        // Education
        if (this.matchesPattern(lowerMessage, ['education', 'degree', 'college', 'university', 'study', 'cgpa', 'qualification'])) {
            return this.getEducationResponse(lowerMessage);
        }

        // Contact - IMPROVED MATCHING
        if (this.matchesPattern(lowerMessage, ['contact', 'email', 'reach', 'connect', 'social', 'how can i', 'get in touch', 'talk to him'])) {
            return this.getContactResponse(lowerMessage);
        }

        // Certifications
        if (this.matchesPattern(lowerMessage, ['certificate', 'certification', 'course', 'training'])) {
            return this.getCertificationsResponse(lowerMessage);
        }

        // Default unknown response
        return {
            text: this.getRandomResponse('unknown'),
            speak: false
        };
    }

    // Helper: Match patterns in message
    matchesPattern(message, patterns) {
        return patterns.some(pattern => message.includes(pattern));
    }

    // Helper: Get random response
    getRandomResponse(type) {
        const responses = AURA_RESPONSES[type];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Get skills response
    getSkillsResponse(message) {
        const isDetailed = message.includes('detail') || message.includes('all') || message.includes('list');
        
        if (isDetailed) {
            const skills = AURA_KNOWLEDGE.skills;
            return {
                text: `Hari has expertise in multiple areas:<br><br>
                       <strong>Languages:</strong> ${skills.languages.join(', ')}<br>
                       <strong>Frameworks:</strong> ${skills.frameworks.join(', ')}<br>
                       <strong>Databases:</strong> ${skills.databases.join(', ')}<br>
                       <strong>AI Tools:</strong> ${skills.aiTools.join(', ')}<br>
                       <strong>Other:</strong> ${skills.other.join(', ')}`,
                speak: true
            };
        } else {
            return {
                text: `Hari is proficient in ${AURA_KNOWLEDGE.skills.languages.join(', ')}, and works with frameworks like ${AURA_KNOWLEDGE.skills.frameworks.join(', ')}. He's also experienced with AI tools including ${AURA_KNOWLEDGE.skills.aiTools.slice(0, 3).join(', ')}.`,
                speak: true
            };
        }
    }

    // Get experience response
    getExperienceResponse(message) {
        const exp = AURA_KNOWLEDGE.experience;
        const isDetailed = message.includes('detail') || message.includes('project') || message.includes('achievement');
        
        if (isDetailed) {
            const project1 = exp.projects[0];
            const project2 = exp.projects[1];
            return {
                text: `Hari currently works at ${exp.company} in ${exp.location}. He has developed impressive projects:<br><br>
                       <strong>${project1.name}:</strong> ${project1.description}. Technologies: ${project1.technologies.join(', ')}. Key achievements include ${project1.achievements[0]} and ${project1.achievements[1]}.<br><br>
                       <strong>${project2.name}:</strong> ${project2.description}. Technologies: ${project2.technologies.join(', ')}.`,
                speak: true
            };
        } else {
            return {
                text: `Hari works at ${exp.company} in ${exp.location} as a ${exp.role}. He has developed cutting-edge projects in chemical informatics and AI-powered solutions, achieving 97.8% accuracy in reaction classification systems.`,
                speak: true
            };
        }
    }

    // Get projects response
    getProjectsResponse(message) {
        const projects = AURA_KNOWLEDGE.projects;
        const isDetailed = message.includes('detail') || message.includes('all');
        
        if (isDetailed) {
            let response = "Hari has worked on several interesting projects:<br><br>";
            projects.forEach(project => {
                response += `<strong>${project.name}:</strong> ${project.description} (${project.technologies.join(', ')})<br><br>`;
            });
            return { text: response, speak: true };
        } else {
            return {
                text: `Hari has developed ${projects.length} personal projects including ${projects.slice(0, 3).map(p => p.name).join(', ')}, and more. Each showcases his skills in web development and user experience design.`,
                speak: true
            };
        }
    }

    // Get education response
    getEducationResponse(message) {
        const edu = AURA_KNOWLEDGE.education;
        return {
            text: `Hari graduated with a ${edu.degree} in ${edu.specialization} from ${edu.college} with a CGPA of ${edu.cgpa}, earning ${edu.grade}. He completed his degree from ${edu.duration}.`,
            speak: true
        };
    }

    // Get contact response
    getContactResponse(message) {
        const personal = AURA_KNOWLEDGE.personal;
        const social = AURA_KNOWLEDGE.social;
        return {
            text: `You can reach Hari at:<br>
                   <strong>Email:</strong> ${personal.email}<br>
                   <strong>LinkedIn:</strong> <a href="${social.linkedin}" target="_blank">View Profile</a><br>
                   <strong>GitHub:</strong> <a href="${social.github}" target="_blank">View Profile</a><br>
                   <strong>LeetCode:</strong> <a href="${social.leetcode}" target="_blank">View Profile</a><br>
                   <strong>Location:</strong> ${personal.location}`,
                speak: true
        };
    }

    // Get personal response (Use full name for introduction)
    getPersonalResponse(message) {
        const personal = AURA_KNOWLEDGE.personal;
        return {
            text: `${personal.name}, also known as ${personal.nickname}, is a ${personal.role} currently working at ${personal.currentCompany} in ${personal.currentLocation}. He's passionate about creating innovative solutions and pushing the boundaries of technology. Born on ${personal.birthday}, he's from ${personal.location}.`,
            speak: true
        };
    }

    // Get certifications response
    getCertificationsResponse(message) {
        const certs = AURA_KNOWLEDGE.certifications;
        return {
            text: `Hari has earned ${certs.length} certifications including:<br>${certs.slice(0, 6).join('<br>')}<br>These demonstrate his commitment to continuous learning and expertise in AI, Java, and automation technologies.`,
            speak: true
        };
    }

    // Animate robot when speaking
    animateRobotSpeaking(isSpeaking) {
        const robot = document.querySelector('.jarvis-robot');
        if (!robot) return;

        if (isSpeaking) {
            robot.classList.add('aura-speaking');
        } else {
            robot.classList.remove('aura-speaking');
        }
    }
}

// Initialize AURA when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.aura = new AuraAssistant();
    });
} else {
    window.aura = new AuraAssistant();
}
