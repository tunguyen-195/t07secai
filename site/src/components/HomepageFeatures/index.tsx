import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function HomepageFeatures() {
  const features = [
    {
      title: 'Phát hiện lỗ hổng thực sự quan trọng',
      description: (
        <>
          <p>
            <strong>Mô hình ngôn ngữ chuyên biệt</strong> của chúng tôi tạo ra các tấn công phù hợp với ngành, doanh nghiệp và ứng dụng của bạn.
          </p>
          <p>Không còn các tấn công mẫu chung chung - mọi tấn công đều được tạo động.</p>
        </>
      ),
      image: '/img/security-coverage.png',
      image2x: '/img/security-coverage.png',
      alt: 'T07SecAI kiểm thử an toàn AI',
      link: '/docs/red-team/llm-vulnerability-types/',
      cta: 'Tìm hiểu thêm',
    },
    {
      title: 'Được kiểm chứng ở quy mô doanh nghiệp',
      description: (
        <>
          <p>
            Được <strong>27 tập đoàn lớn</strong> tin dùng cho các ứng dụng phục vụ hàng trăm triệu người dùng.
          </p>
          <p>
            Được cộng đồng mã nguồn mở <strong>hơn 80.000 lập trình viên</strong> trên toàn thế giới đón nhận.
          </p>
        </>
      ),
      image: '/img/f500-usage.svg',
      image2x: '/img/f500-usage.svg',
      alt: 'T07SecAI triển khai quy mô lớn',
      link: '/docs/red-team/quickstart/',
      cta: 'Bắt đầu',
      className: 'f500',
    },
    /*
    {
      title: 'Set your standards',
      description: (
        <>
          <p>Map to OWASP, NIST, MITRE, EU AI Act, and more.</p>
          <p>
            Customizable to your specific policies and industry regulations, with detailed
            reporting.
          </p>
        </>
      ),
      image: '/img/compliance-frameworks.png',
      image2x: '/img/compliance-frameworks.png',
      alt: 'promptfoo compliance reporting',
      link: '/red-teaming/',
      cta: 'Learn More',
    },
    */
    {
      title: 'An toàn là ưu tiên, thân thiện với lập trình viên',
      image:
        'https://user-images.githubusercontent.com/310310/244891726-480e1114-d049-40b9-bd5f-f81c15060284.gif',
      image2x:
        'https://user-images.githubusercontent.com/310310/244891726-480e1114-d049-40b9-bd5f-f81c15060284.gif',
      description:
        'Làm việc nhanh chóng với giao diện dòng lệnh, tự động tải lại, và bộ nhớ đệm. Không cần SDK, không phụ thuộc đám mây, không cần đăng nhập.',
      link: '/docs/red-team/quickstart/',
      cta: 'Bắt đầu',
    },
    {
      title: 'Triển khai linh hoạt',
      description:
        'Khởi động trong vài phút với công cụ CLI, hoặc chọn giải pháp đám mây quản lý hoặc triển khai tại chỗ cho các tính năng nâng cao và hỗ trợ.',
      image: '/img/deploy-options.svg',
      image2x: '/img/deploy-options.svg',
      alt: 'T07SecAI triển khai linh hoạt',
      link: '/contact/',
      cta: 'Liên hệ',
      className: 'noBorder',
    },
  ];

  return (
    <section className={styles.features}>
      <div className="container">
        <h2 className={styles.featuresTitle}>Vì sao chọn T07SecAI?</h2>
        <div className={styles.featuresList}>
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`${styles.featureItem} ${feature.className ? styles[feature.className] : ''}`}
            >
              <div className={styles.featureContent}>
                <h3>{feature.title}</h3>
                <div>{feature.description}</div>
                <Link to={feature.link} className="button button--secondary">
                  {feature.cta}
                </Link>
              </div>
              <div className={styles.featureImageWrapper}>
                <Link to={feature.link}>
                  <img
                    loading="lazy"
                    src={feature.image}
                    srcSet={`${feature.image} 1x, ${feature.image2x} 2x`}
                    alt={feature.alt}
                    className={`${styles.featureImage} ${feature.className ? styles[feature.className + 'Image'] : ''}`}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
