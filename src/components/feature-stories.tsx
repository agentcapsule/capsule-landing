import styles from "./feature-stories.module.css";

const sampleFile = "systems-paper-reviewer.capsule";
const sampleUrl = `https://raw.githubusercontent.com/agentcapsule/agent-capsule/refs/heads/main/docs/samples/${sampleFile}`;

const messages = {
  "zh-CN": {
    syncTitle: "换台机器，无缝继续",
    syncDescription: "将完整会话与工作区快照带到工作站，打开即可继续。后续同步仅传输缺失的增量对象。",
    laptop: "笔记本",
    saveCheckpoint: "保存快照",
    workstation: "工作站",
    resumeCheckpoint: "恢复并继续",
    benchmark: "同步实测",
    edits: "修改 1 个文件 · 新增 2 轮对话",
    transferred: "仅传输 10 个增量对象",
    size: "约 42 KiB",
    shareTitle: "打包工作流，分享给队友",
    shareDescription: "精选关键对话与项目 Skill，封装为单个 .capsule 文件，队友可直接挂载到自己的项目中。",
    sample: "系统论文审稿",
    contents: ["4 轮示范对话", "审稿 Skill", "审稿工作表"],
    audit: "已通过安全审计",
    download: "下载示例",
  },
  en: {
    syncTitle: "Pick up on another machine.",
    syncDescription: "Take the session and project snapshot to your workstation and resume from there. Later syncs send only the data the destination is missing.",
    laptop: "Laptop",
    saveCheckpoint: "Save a checkpoint",
    workstation: "Workstation",
    resumeCheckpoint: "Open and resume",
    benchmark: "Sync benchmark",
    edits: "1 changed file, 2 new turns",
    transferred: "10 new objects sent",
    size: "About 42 KiB",
    shareTitle: "Hand off a workflow to a teammate.",
    shareDescription: "Package selected conversation turns and a project skill in a .capsule file. A teammate can attach it to their own project.",
    sample: "Systems paper review",
    contents: ["4 teaching turns", "Review skill", "Review worksheet"],
    audit: "Share audit passed",
    download: "Download sample",
  },
} as const;

export function FeatureStories({
  locale,
  repositoryUrl,
}: {
  locale: keyof typeof messages;
  repositoryUrl: string;
}) {
  const copy = messages[locale];

  return (
    <div className={styles.stories}>
      <section id="continue-on-another-machine" className={styles.row} aria-labelledby="sync-story-title">
        <div className={styles.syncLayout}>
          <div className={styles.copy}>
            <h2 id="sync-story-title">{copy.syncTitle}</h2>
            <p>{copy.syncDescription}</p>
          </div>

          <div className={`${styles.panel} ${styles.syncPanel}`}>
            <div className={styles.devices}>
              <div className={styles.device}>
                <span className={`${styles.screen} ${styles.laptop}`} aria-hidden="true" />
                <strong>{copy.laptop}</strong>
                <span>{copy.saveCheckpoint}</span>
              </div>
              <span className={styles.connection} aria-hidden="true" />
              <div className={styles.device}>
                <span className={`${styles.screen} ${styles.workstation}`} aria-hidden="true" />
                <strong>{copy.workstation}</strong>
                <span>{copy.resumeCheckpoint}</span>
              </div>
            </div>

            <div className={styles.receipt}>
              <a href={`${repositoryUrl}/blob/main/docs/assets/demos/README.md#1-gib-sub-second-hot-sync`}>
                {copy.benchmark} <span aria-hidden="true">↗</span>
              </a>
              <p>{copy.edits}</p>
              <div className={styles.transfer}>
                <span>{copy.transferred}</span>
                <strong>{copy.size}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="share-a-workflow" className={styles.row} aria-labelledby="share-story-title">
        <div className={styles.shareLayout}>
          <div className={styles.copy}>
            <h2 id="share-story-title">{copy.shareTitle}</h2>
            <p>{copy.shareDescription}</p>
          </div>

          <div className={`${styles.panel} ${styles.sharePanel}`}>
            <div className={styles.file}>
              <div className={styles.fileHeading}>
                <span className={styles.document} aria-hidden="true" />
                <div>
                  <strong>{copy.sample}</strong>
                  <code>{sampleFile}</code>
                </div>
              </div>

              <ul className={styles.contents} role="list">
                {copy.contents.map((item) => <li key={item}>{item}</li>)}
              </ul>

              <div className={styles.fileFooter}>
                <span className={styles.audit}><span aria-hidden="true">✓</span> {copy.audit}</span>
                <a className={styles.download} href={sampleUrl}>
                  {copy.download} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
