<script>
	import favicon from '#lib/assets/favicon.svg';

    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

	import { themes } from "#lib/modules/themes.js";
	const theme = $state('classic');

	let { children } = $props();

	/** @type {import('@goofans/api').default?} */
    let instance = null;
	let userinfo = $state(null);

    onMount(async () => {
		try {
            instance = await GooFansInstance();
			window.instance = instance;
			if (!instance.sessionId) cookieStore.delete('sessionId');
			else userinfo = await instance.getMyInfo();
        } catch (e) {}
    });
</script>


<svelte:head>
	<title>GooFans</title>
	<link rel="icon" href={favicon} />
	<meta property="og:site_name" content="GooFans" />
  	<meta property="og:title" content="GooFans" />
	<meta property="og:description" content="A community website for World of Goo fans: download new levels, mods and tools, and read resources on how to develop your own." />
	<meta name="theme-color" content="#333333" />
</svelte:head>

<div id="bg" class="background" style:background-image={themes.get(theme).backgroundStyle}></div>
	<div class="wrapper">
		<div id="header" class="header" style:background-image="url(/src/lib/assets/themes/{theme}/header.png)">
			<ul class="links">
				<li>
					<a href="/">Goofans</a>
					<ul class="collapsedLinks">
						<li><a href="/">Portal</a></li>
						<li><a href="">Leaderboards</a></li>
						<li><a href="">News & Updates</a></li>
						<li><a href="https://discord.gg/6bGsMwTfRH">Goofans Discord</a></li>
						<li><a href="http://goofans.com/">Old Goofans</a></li>
					</ul>
				</li>
				<li>
					<a href="">World of Goo</a>
					<ul class="collapsedLinks">
						<li><a href="">Getting World of Goo</a></li>
						<li><a href="">Levels</a></li>
						<li><a href="">Balls</a></li>
						<li><a href="">Easter Eggs</a></li>
						<li><a href="">FAQ</a></li>
						<li><a href="">Leaderboards</a></li>
					</ul>
				</li>
				<li>
					<a href="">GooTool</a>
					<ul class="collapsedLinks">
						<li><a href="">About GooTool</a></li>
						<li><a href="">Download Now</a></li>
						<li><a href="">FAQ</a></li>
						<li><a href="">Troubleshooting</a></li>
					</ul>
				</li>
				<li>
					<a href="">World of Goo Addins</a>
					<ul class="collapsedLinks">
						<li><a href="">Levels</a></li>
						<li><a href="">Level Packs</a></li>
						<li><a href="">Chapters</a></li>
						<li><a href="">Ball Styles (Goo Corp)</a></li>
						<li><a href="">Ball Styles (Other)</a></li>
						<li><a href="">Themes</a></li>
						<li><a href="">Utilities</a></li>
						<li><a href="">Samples</a></li>
						<li><a href="">Other Addins</a></li>
					</ul>
				</li>
				<li>
					<a href="">Developers</a>
					<ul class="collapsedLinks">
						<li><a href="">Level Editor</a></li>
						<li><a href="">Addin File Format</a></li>
						<li><a href="">Game File Formats</a></li>
						<li><a href="">Image Localisation</a></li>
						<li><a href="">Resources</a></li>
						<li><a href="">Developer Forum</a></li>
						<li><a href="">Developer FAQ</a></li>
					</ul>
				</li>
			</ul>
			<ul>
				<li class="account">
					{#if userinfo}
						<a href="/user/{userinfo.id}">{userinfo.username}</a>
					{:else}
						<a href="/login">Login</a>
						<a href="/signup">Signup</a>
					{/if}
				</li>
			</ul>
		</div>
		<!-- This is the main body-->
		<div id="pageBorders" class="pageBorders" style:background-image="url(/src/lib/assets/themes/{theme}/border.png)">
			<div class="page">
				<div class="content" style="min-height: 500px;">{@render children()}</div>
			</div>
		</div>
		<div id="bottom" class="bottom" style:background-image="url(/src/lib/assets/themes/{theme}/bottom.png)"></div>
	</div>

<footer></footer>

<style>
	@font-face {
		font-family: SignPainter;
		src: url(../lib/assets/fonts/TCCEB.TTF)
	}

	:global(*) {
		font-family: SignPainter;
	}

	/* Background OBV! */
	.background {
		left: 0;
		top: 0;
		position: fixed;
		z-index: -1;
		width: 100%;
		height: 100%;
		background-repeat: no-repeat;
		background-position: center;
		background-size: cover;
	}
	/* This is what keeps everything together */
	.wrapper {
		padding-top: 50px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 1020px;
	}

	.header {
		position: relative;
		height: 252px;
		width: 100%;
		background-repeat: no-repeat;
		background-size: contain;
		z-index: 5;
		display: flex;
		align-items: flex-end;
		justify-content: center;
	}

	.links {
		display: flex;
		list-style-type: none;
		li {
			padding: 0px;
			margin-right: 5px;
			z-index: 5;
			a {
				display:block;
				color: rgb(0, 0, 0);
				text-decoration: none;
				background: linear-gradient(180deg,rgb(90, 219, 122, 1) 0%, rgb(123, 255, 138) 100%);
				border-width: 2px;
				border-color: #362d17;
				border-style: solid;
				border-radius: 8px;
				padding: 5px 10px;
			}
			a:hover {
				text-decoration: underline;
				background: linear-gradient(180deg,rgb(132, 182, 131) 0%, rgb(132, 182, 131) 100%);
			}
		}
	}
	.collapsedLinks {
		display:list-item;
		list-style-type: none;
		padding: 0;
		margin: 0;
		position: absolute;
		li {
			margin: 0;
			a {
				background: linear-gradient(180deg,rgb(190, 201, 76) 0%, rgba(219, 219, 90, 1) 100%);
				*:not(:first-child) > & {
					border-top: none;
				}
				&:hover {
					background: linear-gradient(180deg,rgb(152, 178, 110) 0%, rgba(152, 178, 110) 100%);
				}
			}
		}

		*:not(:hover) + &:not(:hover) {
			visibility: hidden;
			height: 0;
		}
	}
	.account {
		list-style-type: none;
		padding: 0px;
		z-index: 5;
		position: absolute;
		right: 40px;
		bottom: 24px;
		a {
			color: rgb(0, 0, 0);
			text-decoration: none;
			background: linear-gradient(180deg,rgb(90, 135, 219) 0%, rgb(125, 123, 255) 100%);
			border-width: 2px;
			border-color: #362d17;
			border-style: solid;
			padding: 5px 10px;
			border-radius: 8px;
		}
		a:hover {
			text-decoration: underline;
			background: linear-gradient(180deg,rgb(70, 108, 178) 0%, rgb(59, 58, 150) 100%);
		}
	}
	.pageBorders {
		position: relative;
		background-repeat: repeat-y;
		z-index: 3;
		width: 100%;
		.page {
			margin: 0px 24px;
			border: 5px solid #362d17;
			background-color: #c6b282;
		}
	}

	.bottom {
		background-repeat: no-repeat;
		height: 335px;
		background-size: contain;
		width: 100%;
	}
</style>
