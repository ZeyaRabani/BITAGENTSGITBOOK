// @ts-nocheck
import * as __fd_glob_13 from "../src/content/docs/token-future/roadmap.mdx?collection=docs"
import * as __fd_glob_12 from "../src/content/docs/token-future/bitagents-token.mdx?collection=docs"
import * as __fd_glob_11 from "../src/content/docs/the-dca-agent/the-dca-agent.mdx?collection=docs"
import * as __fd_glob_10 from "../src/content/docs/the-dca-agent/how-it-works.mdx?collection=docs"
import * as __fd_glob_9 from "../src/content/docs/the-dca-agent/agent-wallet-user-funds.mdx?collection=docs"
import * as __fd_glob_8 from "../src/content/docs/technology-safety/security-risks-limitations.mdx?collection=docs"
import * as __fd_glob_7 from "../src/content/docs/technology-safety/ai-compute-integrations.mdx?collection=docs"
import * as __fd_glob_6 from "../src/content/docs/get-started/quick-start-guide.mdx?collection=docs"
import * as __fd_glob_5 from "../src/content/docs/get-started/managing-plans-troubleshooting.mdx?collection=docs"
import * as __fd_glob_4 from "../src/content/docs/community/official-links.mdx?collection=docs"
import * as __fd_glob_3 from "../src/content/docs/community/faq.mdx?collection=docs"
import * as __fd_glob_2 from "../src/content/docs/why-bitagents.mdx?collection=docs"
import * as __fd_glob_1 from "../src/content/docs/index.mdx?collection=docs"
import { default as __fd_glob_0 } from "../src/content/docs/meta.json?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "src/content/docs", {"meta.json": __fd_glob_0, }, {"index.mdx": __fd_glob_1, "why-bitagents.mdx": __fd_glob_2, "community/faq.mdx": __fd_glob_3, "community/official-links.mdx": __fd_glob_4, "get-started/managing-plans-troubleshooting.mdx": __fd_glob_5, "get-started/quick-start-guide.mdx": __fd_glob_6, "technology-safety/ai-compute-integrations.mdx": __fd_glob_7, "technology-safety/security-risks-limitations.mdx": __fd_glob_8, "the-dca-agent/agent-wallet-user-funds.mdx": __fd_glob_9, "the-dca-agent/how-it-works.mdx": __fd_glob_10, "the-dca-agent/the-dca-agent.mdx": __fd_glob_11, "token-future/bitagents-token.mdx": __fd_glob_12, "token-future/roadmap.mdx": __fd_glob_13, });