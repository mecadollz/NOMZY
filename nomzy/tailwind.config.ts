import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{nomzy:{DEFAULT:"var(--primary)",dark:"var(--primary-dark)",ink:"var(--ink)",soft:"var(--soft)"}}}},plugins:[]} satisfies Config;
