import React, { type ReactNode } from "react";
import { Redirect } from "@docusaurus/router";
import useBaseUrl from "@docusaurus/useBaseUrl";

/** The system's documentation journal in Foundry links to /wiki. */
export default function Wiki(): ReactNode {
  return <Redirect to={useBaseUrl("/wiki/wiki-module")} />;
}
