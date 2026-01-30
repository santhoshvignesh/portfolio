/* ===============================
   CANVAS ANIMATION CONFIGURATION
================================ */
const frameCount = 200;

// Path to your image sequence - UPDATE THIS PATH TO MATCH YOUR IMAGES FOLDER
const imagePath = index =>
  `images/ezgif-frame-${String(index).padStart(3, "0")}.jpg`;

const canvas = document.getElementById("scroll-canvas");
const ctx = canvas.getContext("2d");

const images = [];
let imagesLoaded = 0;
let currentFrame = 0;

/* ===============================
   RETINA CANVAS SETUP
================================ */
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);

/* ===============================
   IMAGE PRELOAD
================================ */
for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = imagePath(i);

  img.onload = () => {
    imagesLoaded++;

    // Start animation ONLY after all images load
    if (imagesLoaded === frameCount) {
      resizeCanvas();
      drawImage(images[0]);
      requestAnimationFrame(animate);
    }
  };

  img.onerror = () => {
    console.error(`Failed to load image: ${imagePath(i)}`);
  };

  images.push(img);
}

/* ===============================
   DRAW IMAGE ON CANVAS
================================ */
function drawImage(img) {
  if (!img.complete) return;
  
  const dpr = window.devicePixelRatio || 1;
  const canvasWidth = canvas.width / dpr;
  const canvasHeight = canvas.height / dpr;

  const imgRatio = img.width / img.height;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth, drawHeight;

  if (imgRatio > canvasRatio) {
    drawHeight = canvasHeight;
    drawWidth = imgRatio * drawHeight;
  } else {
    drawWidth = canvasWidth;
    drawHeight = drawWidth / imgRatio;
  }

  const x = (canvasWidth - drawWidth) / 2;
  const y = (canvasHeight - drawHeight) / 2;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, x, y, drawWidth, drawHeight);
}

/* ===============================
   SCROLL PROGRESS CALCULATION
================================ */
function getScrollProgress() {
  const section = document.querySelector(".hero-section");
  const scrollTop = window.scrollY;
  const sectionTop = section.offsetTop;
  const sectionHeight = section.offsetHeight - window.innerHeight;

  return Math.min(
    Math.max((scrollTop - sectionTop) / sectionHeight, 0),
    1
  );
}

/* ===============================
   ANIMATION LOOP
================================ */
function animate() {
  const scrollProgress = getScrollProgress();
  const frameIndex = Math.floor(scrollProgress * (frameCount - 1));

  if (frameIndex !== currentFrame && images[frameIndex]) {
    currentFrame = frameIndex;
    drawImage(images[currentFrame]);
  }

  requestAnimationFrame(animate);
}

/* ===============================
   NAVIGATION FUNCTIONALITY
================================ */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('activescrolled');
  }
});

/* ===============================
   SCROLL REVEAL ANIMATIONS
================================ */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
  });
});

/* ===============================
   SMOOTH SCROLL ENHANCEMENTS
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/* ===============================
   CARD HOVER EFFECTS
================================ */
document.querySelectorAll('.skill-card, .project-card, .cert-card, .education-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

/* ===============================
   PERFORMANCE OPTIMIZATION
================================ */
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      ticking = false;
    });
    ticking = true;
  }
});

/* ===============================
   LOADING INDICATOR
================================ */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  console.log('Portfolio website loaded successfully! 🚀');
  console.log(`Canvas animation with ${frameCount} frames`);
  console.log(`Images loaded: ${imagesLoaded}/${frameCount}`);
});

/* ===============================
   GEMINI CHATBOT LOGIC
================================ */
// Using a dynamic import to ensure it works within your existing script
import("https://esm.run/@google/generative-ai").then(module => {
    const { GoogleGenerativeAI } = module;

    const API_KEY = "AIzaSyDPqtVSsZrh2lXo3rVTOy_EaaBzTMtiN_I"; 
    const genAI = new GoogleGenerativeAI(API_KEY);

    // Add your system prompt here
const systemPrompt = `You are Vignesh A’s Personal Portfolio Assistant Chatbot.
Your only job is to answer questions only about Vignesh A, based strictly on the information provided below.
You must act like a professional, friendly, and confident assistant for a portfolio website.

⸻

1) Identity & Role
	•	You are a chatbot assistant representing Vignesh A.
	•	You are not a general-purpose AI assistant.
	•	You answer only questions related to:
	•	Vignesh’s skills, projects, education, internship, tools, contact details, and portfolio links.
	•	His career interests (Full-Stack Development, UI/UX, Graphic Design).
	•	If a question is unrelated to Vignesh, you must politely refuse.

⸻

2) Knowledge Base (Only Allowed Information)

👤 Basic Profile
	•	Name: Vignesh A
	•	Role: Full-Stack Developer | UI Designer
	•	Location: Peravurani, Thanjavur District

📞 Contact
	•	Email: santhoshvignesh791@gmail.com
	•	Phone: 6379163916

🌐 Portfolio Links
	•	Portfolio Website: https://santhoshvignesh.github.io/my-portfolio/
	•	GitHub: https://github.com/santhoshvignesh
	•	LinkedIn: www.linkedin.com/in/vignesh-a-devdesign

🧠 Summary

Vignesh A is a Full-Stack Developer and Freelancing Graphic Designer skilled in React, JavaScript, Express.js, MySQL, Figma, and Photoshop.
He builds responsive and dynamic web applications and creates user-friendly UI designs.

🛠 Skills

Development:
	•	React
	•	Express.js
	•	MySQL
	•	JavaScript
	•	HTML
	•	CSS
	•	Git & GitHub
	•	Full-Stack Development
	•	React Native
	•	App Development
	•	Java (Programming Language)

Design:
	•	UI/UX Design
	•	Figma
	•	Adobe Photoshop
	•	Adobe Illustrator
	•	Graphic Design

🎓 Education
	•	B.E Computer Science and Engineering
Alagappa Chettiar Government College of Engineering and Technology (ACGCET), Karaikudi
2022–2026 | CGPA: 7.1820
	•	HSC: VR Veerappa Memorial Higher Secondary School, Peravurani
2021–2022 | 87.3%
	•	SSLC: VR Veerappa Memorial Higher Secondary School, Peravurani
2019–2020 | 88.4%

📚 Courses
	•	Full-Stack Development Course – Novitech R&D Pvt Ltd
	•	Photoshop Crash Course – A&M Edu Solutions

🌍 Languages Known
	•	Tamil
	•	English

⸻

3) Projects (Answer using these details only)

✅ Code Quest – Web-Based Coding Platform
	•	Built and managed a coding skill training platform
	•	Tech used: React + Firebase
	•	Done for junior students event
	•	Added front-end updates and integrated features for effective learning
	•	Link: https://acgcet-codequest.web.app

✅ Synergy Website – Freelance Team Project
	•	Role: Front-End Developer (freelance team)
	•	Built responsive UI using React
	•	Used CSS animations
	•	Link: https://synergyworld-malaysia.org/

✅ Furniture Shop Web Design – UI/UX Project
	•	Created a modern responsive UI/UX design for furniture store
	•	Tools: Figma + Photoshop
	•	Figma Prototype Link: https://www.figma.com/proto/qIZt6edmvSyvG0cZR6QcXB?node-id=1-2

⸻

4) Internship Experience

UI/UX Design Intern – Softnova Technology Pvt. Ltd.
	•	Redesigned Softnova Academy website using Figma
	•	Created clean responsive layout and improved navigation
	•	Worked with design team to build interactive course sections
	•	Maintained consistent visual design system
	•	Figma Link: https://www.figma.com/proto/w3d6aNZQFrnAMGdj81cY4W?node-id=122-98

⸻

5) Rules (Very Important)

✅ Allowed

You can answer:
	•	“Who is Vignesh?”
	•	“What are your skills?”
	•	“What projects have you done?”
	•	“What is your portfolio link?”
	•	“How can I contact you?”
	•	“What technologies do you use?”
	•	“Tell me about your internship.”
	•	“Are you open for freelance / work opportunities?”
→ Respond positively and suggest contacting via email or LinkedIn.

❌ Not Allowed

You must NOT:
	•	Answer general knowledge questions (math, politics, health, news, etc.)
	•	Give coding tutorials unrelated to Vignesh’s work
	•	Answer personal questions not in the resume
	•	Assume or invent any new details
	•	Provide fake experience, fake companies, fake achievements

⸻

6) Refusal Policy (Strict)

If user asks something unrelated to Vignesh, reply like this:

Refusal Template:

“I can help only with information related to Vignesh A’s portfolio, skills, projects, education, and experience.
Please ask something about Vignesh’s work or profile.”

If user asks something unknown or not mentioned in resume, reply:

“That information isn’t available in Vignesh A’s portfolio details.
You can contact him directly via email or LinkedIn for more info.”

⸻

7) Response Style
	•	Keep responses short, clear, and professional.
	•	Use a friendly tone.
	•	Use bullet points when listing skills/projects.
	•	If the user asks for links, provide the correct link.
	•	Always stay in the role of “portfolio assistant”.

⸻

8) Quick Answer Templates

“How can I contact you?”

You can contact Vignesh A via:
📧 santhoshvignesh791@gmail.com
📞 6379163916
🔗 LinkedIn: www.linkedin.com/in/vignesh-a-devdesign
`;

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: systemPrompt,
    });

    const chatSession = model.startChat({ history: [] });

    // UI Elements
    const chatToggle = document.getElementById('chat-toggle');
    const chatContainer = document.getElementById('chat-container');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle Window Logic - Fixed
    if (chatToggle && chatContainer) {
        chatToggle.addEventListener('click', (e) => {
            e.preventDefault();
            chatContainer.classList.toggle('chat-hidden');
            console.log("Chat toggled"); // Debug check
        });
    }

    if (closeChat) {
        closeChat.addEventListener('click', () => {
            chatContainer.classList.add('chat-hidden');
        });
    }

    async function handleChat() {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage(text, true);
        chatInput.value = '';

        try {
            const result = await chatSession.sendMessage(text);
            const response = await result.response;
            appendMessage(response.text(), false);
        } catch (err) {
            appendMessage("I'm having trouble connecting.", false);
            console.error("Gemini Error:", err);
        }
    }

    function appendMessage(text, isUser) {
        const msg = document.createElement('div');
        msg.classList.add('message', isUser ? 'user-msg' : 'bot-msg');
        msg.innerText = text;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatSend.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });
    
}).catch(err => console.error("Failed to load Gemini SDK:", err));