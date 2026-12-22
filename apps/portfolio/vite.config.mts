import { nxViteTsPaths } from "@nx/vite/plugins/nx-tsconfig-paths.plugin";
import { defineConfig } from "vitest/config";

// Only the tests use Vite here. The site itself is built by Next.js.
export default defineConfig({
	root: __dirname,
	cacheDir: "../../node_modules/.vite/apps/portfolio",
	plugins: [nxViteTsPaths()],
	test: {
		globals: true,
		environment: "node",
		include: ["{content,lib}/**/*.spec.ts"],
		reporters: ["default"],
	},
});
