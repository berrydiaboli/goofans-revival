export function load({ cookies }) {
	const theme = cookies.get('theme');

	return {
		theme: theme ?? null
	};
}