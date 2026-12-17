<script>
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();
</script>


<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="wrapper">
	<div>{@render children()}</div>
</div>

<style>

	* {
		margin: 0;
		padding: 0;
	}

	.wrapper {
		width: 100%;
		height: 100%;
		background-color: aqua;
		padding: 0;
		margin: 0;
	}
</style>


