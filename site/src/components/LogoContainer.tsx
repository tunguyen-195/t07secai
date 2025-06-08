import React from 'react';
import clsx from 'clsx';
import styles from './LogoContainer.module.css';

export default function LogoContainer({ className }: { className?: string }) {
  return (
    <div className={clsx(styles.logoContainer, className)}>
      <img style={{ maxWidth: '120px' }} src="/img/logo.png" alt="Logo T07SecAI" />
      <span style={{ fontWeight: 700, fontSize: '1.1rem', marginLeft: 12 }}>
        T07SecAI - Trung tâm An toàn AI T07
      </span>
    </div>
  );
}
