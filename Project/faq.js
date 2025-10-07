const faqs = [
  {
    question: "What the discount are available?",
    answer: "We offer multiple coupuns for the best discount"
  },
  {
    question: "Can I return or exchange items?",
    answer: "Yes, returns and exchanges are allowed within 7 days of delivery."
  },
  {
    question: "Do you offer free shipping?",
    answer: "Yes, on orders above ₹499."
  },
  {
    question: "How can I track my order?",
    answer: "After shipping, you will receive a tracking link via email or SMS."
  },
  {
    question: "the payment methods of do the payments?",
    answer: "yes,we have various type of payment method ,like UPI."
  }
];

window.onload = function () {
  const faqList = document.getElementById('faq-list');

  faqs.forEach(faq => {
    const li = document.createElement('li');

    const question = document.createElement('div');
    question.textContent = faq.question;
    question.style.fontWeight = 'bold';
    question.style.cursor = 'pointer';

    const answer = document.createElement('div');
    answer.textContent = faq.answer;
    answer.style.display = 'none';

    question.addEventListener('click', () => {
      answer.style.display = (answer.style.display === 'block') ? 'none' : 'block';
    });

    li.appendChild(question);
    li.appendChild(answer);
    faqList.appendChild(li);
  });
};