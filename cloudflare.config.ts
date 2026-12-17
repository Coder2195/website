import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "website",
		compatibilityDate: "2026-12-17",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
		cache: {
			enabled: true,
		},
		workersDev: false,
		previewUrls: false,
	},
});
