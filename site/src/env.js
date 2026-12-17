import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    SITE_PORT: {public: true},
	BACKEND_URL: {public: true}
});