
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

// Career FAQ database
const faqs = [
    {
        keywords: ["computer science", "career options", "after cs", "cs"],
        answer: "After Computer Science, you can explore careers such as Software Developer, AI Engineer, Data Scientist, Cybersecurity Analyst, Web Developer, Cloud Engineer and Machine Learning Engineer."
    },
    {
        keywords: ["choose career", "right career", "career path"],
        answer: "To choose the right career, identify your interests, strengths and goals. Explore different fields, learn about their requirements, try small projects and seek guidance from experienced people."
    },
    {
        keywords: ["future skills", "important skills", "skills"],
        answer: "Important future skills include problem-solving, communication, programming, critical thinking, creativity, adaptability, data analysis and artificial intelligence."
    },
    {
        keywords: ["technology careers", "best technology careers", "tech careers"],
        answer: "Popular technology careers include Software Developer, AI Engineer, Data Scientist, Cybersecurity Analyst, Cloud Engineer, Web Developer and Machine Learning Engineer."
    },
    {
        keywords: ["artificial intelligence", "what is ai", "ai engineer"],
        answer: "Artificial Intelligence is a branch of computer science that enables machines to perform tasks that normally require human intelligence. AI engineers build intelligent applications and systems."
    },
    {
        keywords: ["software developer", "software engineer"],
        answer: "Software developers design, build, test and maintain applications. Start by learning a programming language such as Python, Java or C++, and practise problem-solving."
    },
    {
        keywords: ["cybersecurity", "cyber security"],
        answer: "Cybersecurity focuses on protecting computers, networks and information from digital threats. Careers include security analyst, security engineer and security researcher."
    },
    {
        keywords: ["data science", "data scientist"],
        answer: "Data science involves collecting, analysing and interpreting data to discover useful insights. Important skills include Python, statistics, SQL and data visualisation."
    },
    {
        keywords: ["higher studies", "masters", "master's"],
        answer: "Higher studies can help you specialise in a field. Popular options include Master's degrees in Computer Science, Artificial Intelligence, Data Science and Cybersecurity."
    },
    {
        keywords: ["internship", "internships"],
        answer: "Internships help you gain practical experience. Build projects, prepare your resume, practise technical skills and explore opportunities on official company career websites."
    },
    {
        keywords: ["programming language", "learn coding", "coding"],
        answer: "Popular programming languages include Python, Java, C, C++ and JavaScript. Choose one based on your goals and practise regularly by building small projects."
    },
    {
        keywords: ["web development", "web developer"],
        answer: "Web developers create websites and web applications. Start with HTML, CSS and JavaScript, then explore frontend or backend development."
    },
    {
        keywords: ["cloud computing", "cloud engineer"],
        answer: "Cloud computing involves using internet-based services for storage, computing and applications. You can explore platforms such as AWS, Microsoft Azure and Google Cloud."
    },
    {
        keywords: ["communication skills", "soft skills"],
        answer: "Communication, teamwork, time management, adaptability and problem-solving are valuable soft skills in almost every career."
    },
    {
        keywords: ["resume", "cv"],
        answer: "A good resume should include your education, technical skills, projects, achievements and relevant experience. Keep it clear, organised and accurate."
    }
];

// Find the best matching answer
function getResponse(question) {

    const text = question.toLowerCase();

    let bestMatch = null;
    let highestScore = 0;

    for (const faq of faqs) {

        let score = 0;

        for (const keyword of faq.keywords) {

            if (text.includes(keyword)) {
                score += keyword.length;
            }
        }

        if (score > highestScore) {
            highestScore = score;
            bestMatch = faq;
        }
    }

    if (bestMatch) {
        return bestMatch.answer;
    }

    return "I'm not sure about that yet. Please try asking about career options, programming, AI, cybersecurity, internships or higher studies.";
}

// Display chat messages
function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(sender + "-message");
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send user message
function sendMessage() {

    const question = userInput.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user");

    userInput.value = "";

    const answer = getResponse(question);

    setTimeout(function () {
        addMessage(answer, "bot");
    }, 400);
}

// Suggested question buttons
function askQuestion(question) {

    userInput.value = question;

    sendMessage();
}

// Button click event
sendButton.addEventListener("click", sendMessage);

// Enter key event
userInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
