import { definePreview } from '@storybook/sveltekit';

export default definePreview({
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		}
	}
});
