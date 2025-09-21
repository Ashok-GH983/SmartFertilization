import React, { useState } from 'react';

export default function Blog() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "What is the best fertilizer for tomatoes?",
            answer: "Tomatoes thrive with a balanced fertilizer (10-10-10 NPK). Apply it every 2 weeks during the growing season."
        },
        {
            question: "How often should I fertilize my plants?",
            answer: "It depends on the plant type and soil conditions. Generally, fertilize every 4-6 weeks during the growing season."
        },
        {
            question: "Can I use organic fertilizers?",
            answer: "Yes, organic fertilizers like compost or manure are excellent for improving soil health and providing nutrients."
        },
        {
            question: "What is the ideal soil pH for most plants?",
            answer: "Most plants prefer a soil pH between 6.0 and 7.0. Some plants, like blueberries, prefer more acidic soil (pH 4.5-5.5)."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="blog-page">
            <h1>Blog</h1>
            <p>Stay updated with the latest tips and tricks for plant care.</p>

            <div className="blog-content">
                <h2>Latest Posts</h2>
                <ul>
                    <li>How to Choose the Right Fertilizer for Your Plants</li>
                    <li>Top 5 Tips for Healthy Soil</li>
                    <li>Understanding Soil pH and Its Importance</li>
                </ul>
            </div>

            <div className="faq-section">
                <h2>Frequently Asked Questions</h2>
                {faqs.map((faq, index) => (
                    <div key={index} className="faq-item">
                        <button
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                        >
                            {faq.question}
                            <span className="faq-icon">{openIndex === index ? '-' : '+'}</span>
                        </button>
                        {openIndex === index && (
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}