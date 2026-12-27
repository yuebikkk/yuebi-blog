import React, { useRef, useState } from 'react';
import styles from '../../styles/MDXContent.module.scss';

export default function CodeBlock({ children }: { children?: React.ReactNode }) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  let lang = 'TEXT';
  if (React.isValidElement(children)) {
    const cls = (children.props as { className?: string })?.className || '';
    const match = cls.match(/language-([\w+-]+)/i);
    if (match) lang = match[1].toUpperCase();
  }

  const handleCopy = async () => {
    const text = preRef.current?.innerText || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // 剪贴板权限被拒时忽略
    }
  };

  return (
    <div className={styles.codeBlockWrap}>
      <div className={styles.codeBlockHeader}>
        <span className={styles.codeLang}>{lang}</span>
        <button type="button" className={styles.copyBtn} onClick={handleCopy}>
          {copied ? 'COPIED' : 'COPY'}
        </button>
      </div>
      <pre ref={preRef} className={styles.codeBlock}>{children}</pre>
    </div>
  );
}
