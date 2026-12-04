import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	ignoreDependencies: [
		// Agent skills are loaded by tooling rather than imported by source code.
		'@videojs/skills',
		'modern-web-guidance',
	],
	ignoreWorkspaces: ['playground', 'playground-starlight'],
})
