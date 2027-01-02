import React, { type ReactNode } from "react";
import { useBlogPost } from "@docusaurus/plugin-content-blog/client";
import Info from "@theme-original/BlogPostItem/Header/Info";
import type InfoType from "@theme/BlogPostItem/Header/Info";
import type { WrapperProps } from "@docusaurus/types";
import styles from "./styles.module.css";

/** Release notes are history while the docs are kept up to date, so say so on each release's page. */
export default function InfoWrapper(props: WrapperProps<typeof InfoType>): ReactNode {
  const { metadata, isBlogPostPage } = useBlogPost();
  return (
    <>
      <Info {...props} />
      {isBlogPostPage && (
        <p className={styles.versionNote}>
          These notes describe {metadata.title}. Links to the documentation show how the latest
          version works.
        </p>
      )}
    </>
  );
}
