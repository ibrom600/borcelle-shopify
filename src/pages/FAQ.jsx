import { div } from "framer-motion/client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';


const FAQ = () => {
  const [active, setActive] = useState(null);

  const toggle = (i) => {
    setActive(active === i ? null : i);
  };

  const data = [
    {
      q: "Can I use a template for free?",
      a: "Yes, the entire collection of FAQ templates is available free of charge. You can stay on a Free plan forever without limitations."
    },
    {
      q: "Can I change an FAQ template’s design?",
      a: "Yes, every template offers full customization: fonts, colors, spacing, layout, and more."
    },
    {
      q: "Do I need to edit my website’s HTML?",
      a: "No, you only paste a small embed code where you want the FAQ to appear."
    },
    {
      q: "What are the best examples of using templates?",
      a: "Online stores, healthcare, travel, real estate, and professional services benefit greatly from FAQ templates."
    },
    {
      q: "Can I create my own FAQ version?",
      a: "Yes, you can fully customize questions and answers to match your business needs."
    },
    {
      q: "Can I reorder questions manually?",
      a: "Yes, you can arrange questions in any order you want."
    }
  ];

  return (
    <div>
    <div className="circle"></div>
    <div className="circle-2"></div>
    <div className="faq-page">
      <h1 className="faq-title" >
        <Typewriter
          words={['Frequently Asked Questions', 'You can contact us', 'Best Deals']}
          loop = {0}
          cursor
          cursorStyle='|'
          typeSpeed={70}
          deleteSpeed={70}
          delaySpeed={500}
        />
      </h1>

      <div className="faq-container">
        {data.map((item, i) => (
          <div className="faq-item" key={i} data-aos="fade-down" >
            <div className="faq-question" onClick={() => toggle(i)}>
              <h3>{item.q}</h3>
              <span className={`faq-icon ${active === i ? "open" : ""}`}>
                {active === i ? "−" : "+"}
              </span>
            </div>

            <div
              className="faq-answer"
              style={{
                maxHeight: active === i ? "300px" : "0px"
              }}
            >
              <p>{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
   </div>
  );
};

export default FAQ;