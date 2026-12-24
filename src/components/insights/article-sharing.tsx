"use client";

import { useState } from "react";
import styles from "./article.module.css";

type ArticleSharingProps = Readonly<{
  title: string;
  labels: Readonly<{
    heading: string;
    linkedin: string;
    x: string;
    copy: string;
    copied: string;
    copyFailed: string;
  }>;
}>;

export function ArticleSharing({ labels, title }: ArticleSharingProps) {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  function shareOnLinkedIn() {
    const url = new URL("https://www.linkedin.com/sharing/share-offsite/");
    url.searchParams.set("url", window.location.href);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  function shareOnX() {
    const url = new URL("https://x.com/intent/post");
    url.searchParams.set("url", window.location.href);
    url.searchParams.set("text", title);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  async function copyArticleLink() {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus(labels.copyFailed);
      return;
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus(labels.copied);
    } catch {
      setCopyStatus(labels.copyFailed);
    }
  }

  return (
    <div className={styles.sharing}>
      <p className={styles.asideLabel}>{labels.heading}</p>
      <div className={styles.shareActions}>
        <button onClick={shareOnLinkedIn} type="button">
          {labels.linkedin}
        </button>
        <button onClick={shareOnX} type="button">
          {labels.x}
        </button>
        <button onClick={copyArticleLink} type="button">
          {labels.copy}
        </button>
      </div>
      {copyStatus ? (
        <p aria-live="polite" className={styles.copyStatus} role="status">
          {copyStatus}
        </p>
      ) : null}
    </div>
  );
}
