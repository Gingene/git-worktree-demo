import { useState } from "react";

function FAQ({ data }) {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq" aria-label="常見問題">
      <div className="container">
        <div className="section-header">
          <span className="section-header__badge">FAQ</span>
          <h2 className="section-header__title">常見問題</h2>
          <p className="section-header__desc">
            還有疑問嗎？以下是用戶最常詢問的問題。若找不到答案，歡迎隨時聯繫我們的支援團隊。
          </p>
        </div>

        <div className="faq__list" role="list">
          {data.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.id}
                className={`faq__item${isOpen ? " faq__item--open" : ""}`}
                role="listitem"
              >
                <button
                  className="faq__question"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                >
                  <span className="faq__question-text">{item.question}</span>
                  <span className="faq__icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  className="faq__answer"
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                >
                  <div className="faq__answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
