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
				<a href="/">Goofans</a>
				<ul class="collapsedLinks">
					<li><a href="">Portal</a></li>
					<li><a href="">Porta34523l</a></li>
					<li><a href="">Por53tal</a></li>
					<li><a href="">Por345tal</a></li>
				</ul>
			</li>
			<li>
				<a href="">World of Goo</a>
				<ul class="collapsedLinks">
					<li><a href="">Portal</a></li>
					<li><a href="">Porta345323l</a></li>
				</ul>
			</li>
			<li>
				<a href="">GooTool</a>
				<ul class="collapsedLinks">
					<li><a href="">Portal</a></li>
					<li><a href="">Porta345323l</a></li>
					<li><a href="">Por53tal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
				</ul>
			</li>
			<li>
				<a href="">World of Goo Addins</a>
				<ul class="collapsedLinks">
					<li><a href="">Portal</a></li>
					<li><a href="">Porta345323l</a></li>
					<li><a href="">Por53tal</a></li>
					<li><a href="">Portal</a></li>
				</ul>
			</li>
			<li>
				<a href="">Developers</a>
				<ul class="collapsedLinks">
					<li><a href="">Portal</a></li>
					<li><a href="">Porta345323l</a></li>
					<li><a href="">Por53tal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
					<li><a href="">Portal</a></li>
				</ul>
			</li>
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
		
		li {
			padding: 0px;
			margin-right: 10px;
			a {
				display:block;
				color: rgb(0, 0, 0);
				text-decoration: none;
				background: linear-gradient(180deg,rgb(90, 219, 122, 1) 0%, rgb(123, 255, 138) 100%);
				border-width: 2px;
				border-color: #362d17;
				border-style: solid;
				padding: 10px;
			}
			a:hover {
				color: rgb(0, 0, 0);
				text-decoration: underline;
				background-color: rgb(122, 170, 121);
				background: linear-gradient(180deg,rgb(132, 182, 131) 0%, rgb(132, 182, 131) 100%);
			}
		}
	}
	.collapsedLinks {
		display:list-item;
		list-style-type: none;
		padding: 0;
		margin: 0;
		li {
			margin: 0;
			a {
				border-top: none;
				background-color: #bbd296;
				background: linear-gradient(180deg,rgb(190, 201, 76) 0%, rgba(219, 219, 90, 1) 100%);
			}
			a:hover {
				background-color: rgb(152, 178, 110);
				background: linear-gradient(180deg,rgb(152, 178, 110) 0%, rgba(152, 178, 110) 100%);
			}
		}

		*:not(:hover) + &:not(:hover) {
			visibility: hidden;
			height: 0;
		}
	}
</style>


