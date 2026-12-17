<script>
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();
</script>


<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="wrapper">
	<div class="header">
		<ul class="links">
			<li><a href="">Goofans</a></li>
			<li><a href="">World of Goo</a></li>
			<li><a href="">GooTool</a></li>
			<li><a href="">World of Goo Addins</a></li>
			<li><a href="">Developers</a></li>
		</ul>
	</div>
	<div class="body">{@render children()}</div>
</div>

<footer></footer>

<style>
	.wrapper {
		background-color: rgb(154, 211, 227);
		width: 80%;
		margin: 0 auto;
	}
	.links {
		display: flex;
		list-style-type: none;
		li {
			padding: 10px;
			a {
				color: white;
				text-decoration: none;
				background-color: blueviolet;
				padding: 10px;
			}
		}
	}
</style>


