import React from 'react';
import styles from '../styles.module.css';

const testimonials = [
  {
    quote:
      "T07SecAI đã nâng cao đáng kể mức độ an toàn LLM của chúng tôi. Nó là công cụ quan trọng cho bất kỳ doanh nghiệp nào làm việc với AI.",
    author: 'Jane Doe, CTO at TechCorp',
  },
  {
    quote:
      'Tính năng quét và theo dõi liên tục đã tiết kiệm chúng tôi hàng nghìn giờ và ngăn chặn các rủi ro an toàn.',
    author: 'John Smith, Head of AI Security at InnovateCo',
  },
];

export default function Testimonials(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>What Our Customers Say</h2>
        <div className={styles.testimonialGrid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={styles.testimonialItem}>
              <blockquote>{testimonial.quote}</blockquote>
              <p className={styles.testimonialAuthor}>{testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
