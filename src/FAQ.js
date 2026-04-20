
import React, { useState } from 'react';
import './FAQ.css'; // Import your CSS file

const FAQ = () => {
  const faqItems = [
    {
      id: 1,
      question: 'Q1: Can the AI model consider evolving project requirements and adapt its recommendations accordingly?',
      answer: ' Yes, the AI model is designed to dynamically adjust its recommendations as project requirements evolve. It can analyze changes in real-time, ensuring that the elicitation techniques suggested remain aligned with the evolving needs of the project.',
    },
    {
      id: 2,
      question: ' Q2: How does the AI system handle scenarios where client requirements are not explicitly stated or are ambiguous?',
      answer: '  The AI model is trained to deal with ambiguity by using probabilistic reasoning and seeking clarification from stakeholders. It can propose elicitation techniques that help uncover implicit requirements and facilitate a more comprehensive understanding of the client needs.',
    },
    {
      id: 3,
      question: ' Q3:  What role does human input play in the AI-driven elicitation technique selection process?',
      answer: ' Human input is valuable in refining and validating the AI recommendations. Stakeholders, including requirement engineers and clients, can provide feedback, corrections, or additional context, allowing the AI system to continuously improve its understanding and enhance the accuracy of future recommendations',
    },
    {
      id: 4,
      question: ' Q4: How does the AI-driven approach compare with traditional methods in terms of efficiency and project success rates?',
      answer: ' The AI-driven approach aims to outperform traditional methods by leveraging data-driven insights, adapting to evolving project dynamics, and reducing the impact of human bias. Preliminary evaluations suggest improved efficiency and increased project success rates compared to solely relying on human expertise.',
    
    },

    // Add more FAQ items as needed
  ];

  const [openItems, setOpenItems] = useState({});

  const toggleItem = (itemId) => {
    setOpenItems((prevOpenItems) => ({
      ...prevOpenItems,
      [itemId]: !prevOpenItems[itemId],
    }));
  };

  return (
    <body class={"centerblock main-container"}>
      <div class={"maindiv"}>
        <h3 class={"heading"}>
          <b>Faqs</b>
        </h3>
        <p class={"caption"}>Click the Questions</p>
      </div>

      <div className="faq-page">
        <div className="faq-container col-md-7">
          <div className="faq-header">
            <h3 class={"text-Segoe"}>Frequently Asked Questions..?</h3>
          </div>

          <div className="faq-list">
            {faqItems.map((item) => (
              <div key={item.id} className="faq-item">
                <div
                  className="question text-Segoe"
                  onClick={() => toggleItem(item.id)}
                >
                  {item.question}
                  <p
                    className={`toggle-icon ${
                      openItems[item.id] ? "open" : "closed"
                    }`}
                  >
                    {openItems[item.id] ? "" : ""}
                  </p>
                </div>
                {openItems[item.id] && (
                  <div className="answer text-Segoe">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </body>
  );
};

export default FAQ;
