import { useState } from "react";

const faqs = [
  { q: "What is React?", a: "A JavaScript library for building user interfaces." },
  { q: "What are hooks?", a: "Functions that let you use state and lifecycle features in functional components." },
];

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      {faqs.map((faq, index) => (
        <div key={index}>
          <h4 onClick={() => setOpenIndex(openIndex === index ? null : index)} style={{ cursor: "pointer" }}>
            {faq.q}
          </h4>
          {openIndex === index && <p>{faq.a}</p>}
        </div>
      ))}
    </div>
  );
}