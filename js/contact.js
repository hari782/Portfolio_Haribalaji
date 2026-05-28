/* ===================================
   CONTACT FORM WITH EMAILJS
   Direct Email Delivery to haribalaji2583@gmail.com
   =================================== */

// Initialize EmailJS with your public key
(function() {
    // Your actual EmailJS public key
    emailjs.init("iQMIMt6BbBscV7PG0");
})();

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validate form
            if (!name || !email || !message) {
                showMessage('Please fill in all fields.', 'error');
                return;
            }
            
            // Validate email format
            if (!isValidEmail(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('.submit-btn');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Prepare template parameters
            const templateParams = {
                from_name: name,
                from_email: email,
                message: message,
                to_email: 'haribalaji2583@gmail.com'
            };
            
            // Send email using EmailJS
            // Your actual Service ID and Template ID
            emailjs.send('service_xcn3ig6', 'template_r2msd8v', templateParams)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    showMessage('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
                    contactForm.reset();
                    
                    // Remove has-value class from inputs
                    const formInputs = contactForm.querySelectorAll('.input-wrapper input, .input-wrapper textarea');
                    formInputs.forEach(input => {
                        input.classList.remove('has-value');
                    });
                    
                    // Remove loading state
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }, function(error) {
                    console.log('FAILED...', error);
                    showMessage('❌ Failed to send message. Please try again or email me directly.', 'error');
                    
                    // Remove loading state
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                });
        });
    }
    
    // Show message function
    function showMessage(text, type) {
        if (formMessage) {
            formMessage.textContent = text;
            formMessage.className = 'form-message ' + type;
            formMessage.style.display = 'block';
            
            // Hide message after 5 seconds
            setTimeout(function() {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Floating label effect for new form structure
    const formInputs = document.querySelectorAll('.input-wrapper input, .input-wrapper textarea');
    formInputs.forEach(input => {
        // Check if input has value on page load
        if (input.value) {
            input.classList.add('has-value');
        }
        
        // Add class when input has value
        input.addEventListener('input', function() {
            if (this.value) {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
        
        // Add class on focus
        input.addEventListener('focus', function() {
            this.classList.add('focused');
        });
        
        // Remove class on blur if empty
        input.addEventListener('blur', function() {
            this.classList.remove('focused');
            if (!this.value) {
                this.classList.remove('has-value');
            }
        });
    });
});

/* ===================================
   EMAILJS SETUP INSTRUCTIONS
   =================================== */

/*
🚀 STEP-BY-STEP SETUP GUIDE FOR EMAILJS:

1️⃣ CREATE EMAILJS ACCOUNT:
   - Go to: https://www.emailjs.com/
   - Click "Sign Up" (it's FREE!)
   - Verify your email

2️⃣ ADD EMAIL SERVICE:
   - Go to "Email Services" in dashboard
   - Click "Add New Service"
   - Choose "Gmail" 
   - Click "Connect Account"
   - Sign in with: haribalaji2583@gmail.com
   - Allow EmailJS permissions
   - Note your SERVICE_ID (e.g., "service_abc123")

3️⃣ CREATE EMAIL TEMPLATE:
   - Go to "Email Templates" in dashboard
   - Click "Create New Template"
   - Set Template Name: "Portfolio Contact Form"
   
   📧 TEMPLATE CONFIGURATION:
   
   To Email: haribalaji2583@gmail.com
   
   Subject: 
   New Contact from {{from_name}} - Portfolio
   
   Content (Body):
   Hello Haribalaji,
   
   You have received a new message from your portfolio website!
   
   📋 Contact Details:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Name: {{from_name}}
   Email: {{from_email}}
   
   💬 Message:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   {{message}}
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   
   📧 Reply to: {{from_email}}
   
   Best regards,
   Your Portfolio Contact Form
   
   - Click "Save"
   - Note your TEMPLATE_ID (e.g., "template_xyz789")

4️⃣ GET PUBLIC KEY:
   - Go to "Account" → "General"
   - Find "Public Key" section
   - Copy your Public Key (e.g., "abcdefghijklmnop")

5️⃣ UPDATE THIS FILE (contact.js):
   
   Line 9: Replace 'YOUR_PUBLIC_KEY' with your actual public key
   Example: emailjs.init("abcdefghijklmnop");
   
   Line 54: Replace 'YOUR_SERVICE_ID' with your service ID
   Example: emailjs.send('service_abc123', ...
   
   Line 54: Replace 'YOUR_TEMPLATE_ID' with your template ID
   Example: emailjs.send('service_abc123', 'template_xyz789', ...

6️⃣ TEST YOUR FORM:
   - Open your portfolio in browser
   - Fill out the contact form
   - Click "Send Message"
   - Check haribalaji2583@gmail.com inbox
   - You should receive the email within seconds! ✨

📊 EMAILJS FREE PLAN:
   ✅ 200 emails per month (perfect for portfolio!)
   ✅ No credit card required
   ✅ Professional email delivery
   ✅ Spam protection
   ✅ Email tracking & analytics

🔒 SECURITY NOTE:
   - Public Key is safe to expose in frontend code
   - EmailJS handles all security on their servers
   - Your Gmail password is never exposed

💡 TROUBLESHOOTING:
   - If emails don't arrive, check EmailJS dashboard logs
   - Verify Gmail service is connected properly
   - Check spam folder in Gmail
   - Ensure all IDs are correctly copied

🎉 THAT'S IT! Your contact form will send emails directly to your inbox!

Need help? Visit: https://www.emailjs.com/docs/
*/
