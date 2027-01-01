import styles from "./styles.module.css";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { JSX, ReactNode } from "react";

export const LightInvertSvg = ({
  src,
  width,
  alt,
}: {
  src: string;
  width: string;
  alt?: string;
}): JSX.Element => (
  <img className={styles.lightInvert} src={useBaseUrl(src)} width={width} alt={alt} />
);

export const CenterIt = ({ children }: { children: ReactNode }): JSX.Element => (
  <span className={styles.centerIt}>{children}</span>
);

export const ThemeInvert = ({ children }: { children: ReactNode }): JSX.Element => (
  <span className={styles.lightInvert}>{children}</span>
);

export const GithubIssue = ({ issue, repo }: { issue: string; repo: string }): JSX.Element => (
  <a
    title="Related Github Issue"
    className="theme-doc-version-badge badge badge--secondary"
    href={`https://github.com/sun-dragon-cult/${repo}/issues/${issue}`}
    target="_blank"
  >
    <label>
      <img src={"/img/github-mark.svg"} width={"13.5px"} />
      &nbsp;#{issue}
    </label>
  </a>
);
