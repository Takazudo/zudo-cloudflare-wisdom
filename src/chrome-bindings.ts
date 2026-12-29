import { defineChromeBindings } from "@takazudo/zudo-doc/chrome-bindings";
import type { SidebarsConfig } from "@takazudo/zudo-doc/sidebar-utils";

// Keep the generated tree and stop Broaden at each header section.
const sidebarsConfig: SidebarsConfig = {
  "getting-started": { items: [], scopeRoot: "configured" },
  pages: { items: [], scopeRoot: "configured" },
  workers: { items: [], scopeRoot: "configured" },
  ai: { items: [], scopeRoot: "configured" },
  storage: { items: [], scopeRoot: "configured" },
  cicd: { items: [], scopeRoot: "configured" },
  recipes: { items: [], scopeRoot: "configured" },
  claude: { items: [], scopeRoot: "configured" },
};

export const chromeBindings = defineChromeBindings({ sidebarsConfig });
