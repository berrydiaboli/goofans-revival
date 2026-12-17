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
			<li>
				<a href="">Goofans</a>
				<ul class="collapsedLinks">
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
				</ul>
			</li>
			<li>
				<a href="">World of Goo</a>
				<ul>
					<li><a href=""></a></li>
				</ul>
			</li>
			<li><a href="">GooTool</a></li>
			<li><a href="">World of Goo Addins</a></li>
			<li><a href="">Developers</a></li>
		</ul>
	</div>
	<!-- This is the main body-->
	<div style="min-height: 1500px;" class="body">{@render children()}</div>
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
		float: right;
		> li {
			padding: 0px;
			a {
				color: rgb(0, 0, 0);
				text-decoration: none;
				background-color: #97d296;
				border-width: 2px;
				border-color: #362d17;
				border-style: solid;
				padding: 10px;
			}
			a:hover {
				color: rgb(0, 0, 0);
				text-decoration: underline;
				background-color: #7aaa79;
			}
		}
	}
	.collapsedLinks {
		list-style-type: none;
	}
</style>


