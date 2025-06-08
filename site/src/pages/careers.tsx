import React, { useEffect } from 'react';
import Layout from '@theme/Layout';
import styles from './careers.module.css';

export default function Careers(): JSX.Element {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://jobs.ashbyhq.com/promptfoo/embed';
    script.async = true;

    document.body.appendChild(script);
  }, []);

  return (
    <Layout title="Cơ hội nghề nghiệp tại T07SecAI" description="Định hình tương lai an toàn LLM">
      <h1 className={styles.careersTitle}>Cơ hội nghề nghiệp tại T07SecAI</h1>
      <div id="ashby_embed" />
    </Layout>
  );
}
