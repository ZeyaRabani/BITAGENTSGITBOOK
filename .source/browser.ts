// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"index.mdx": () => import("../src/content/docs/index.mdx?collection=docs"), "why-bitagents.mdx": () => import("../src/content/docs/why-bitagents.mdx?collection=docs"), "community/faq.mdx": () => import("../src/content/docs/community/faq.mdx?collection=docs"), "community/official-links.mdx": () => import("../src/content/docs/community/official-links.mdx?collection=docs"), "get-started/managing-plans-troubleshooting.mdx": () => import("../src/content/docs/get-started/managing-plans-troubleshooting.mdx?collection=docs"), "get-started/quick-start-guide.mdx": () => import("../src/content/docs/get-started/quick-start-guide.mdx?collection=docs"), "technology-safety/ai-compute-integrations.mdx": () => import("../src/content/docs/technology-safety/ai-compute-integrations.mdx?collection=docs"), "technology-safety/security-risks-limitations.mdx": () => import("../src/content/docs/technology-safety/security-risks-limitations.mdx?collection=docs"), "the-dca-agent/agent-wallet-user-funds.mdx": () => import("../src/content/docs/the-dca-agent/agent-wallet-user-funds.mdx?collection=docs"), "the-dca-agent/how-it-works.mdx": () => import("../src/content/docs/the-dca-agent/how-it-works.mdx?collection=docs"), "the-dca-agent/the-dca-agent.mdx": () => import("../src/content/docs/the-dca-agent/the-dca-agent.mdx?collection=docs"), "token-future/bitagents-token.mdx": () => import("../src/content/docs/token-future/bitagents-token.mdx?collection=docs"), "token-future/roadmap.mdx": () => import("../src/content/docs/token-future/roadmap.mdx?collection=docs"), }),
};
export default browserCollections;