<script>
	import favicon from '#lib/assets/favicon.png';

    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

	import { theme, themes } from "#lib/modules/themes.svelte.js";
    import ButtonComponent from '#lib/components/ButtonComponent.svelte';
    import CollapsedButtonComponent from '#lib/components/CollapsedButtonComponent.svelte';
    import WaterComponent from '#lib/components/layout/WaterComponent.svelte';
	import LogonComponent from '#lib/components/layout/LogonComponent.svelte';
    import logonState from '#lib/modules/logon-state.svelte.js';

	let { data, children } = $props();

	/** @type {import('@goofans/api').default?} */
    let instance = $state(null);

	if (themes.has(data.theme)) theme.setTheme(data.theme, true);

    onMount(async () => {
		try {
            instance = await GooFansInstance();
			window.goofans = instance;
			if (!instance.sessionId) cookieStore.delete('sessionId');
        } catch (e) {}
    });

	async function logOut() {
		await instance.logout();
		cookieStore.delete('sessionId');
		location.reload();
	}
</script>


<svelte:head>
	<title>GooFans</title>
	<link rel="icon" href={favicon} />

	<meta property="og:site_name" content="GooFans" />
  	<meta property="og:title" content="GooFans" />
	<meta property="og:description" content="A community website for World of Goo fans: download new levels, mods and tools, and read resources on how to develop your own." />
	<meta name="theme-color" content="#333333" />
</svelte:head>

<div id="bg" class="background" style:background-image={theme.object.backgroundStyle}></div>
	<div class="wrapper">
		<div id="header" class="header" style:background-image="url(/src/lib/assets/themes/{theme.id}/header.png)">
			<ul class="links" style:background-color={theme.object.navBackground}>
				<li>
					<CollapsedButtonComponent title="GooFans" href="/">
						<ButtonComponent type="collapsed">Leaderboards</ButtonComponent>
						<ButtonComponent type="collapsed">News & Updates</ButtonComponent>
						<ButtonComponent type="collapsed" href="https://discord.goofans.net/" newtab>Discord</ButtonComponent>
						<ButtonComponent type="collapsed" href="https://goofans.com" newtab>Old GooFans</ButtonComponent>
					</CollapsedButtonComponent>
				</li>
				<li>
					<CollapsedButtonComponent title="World of Goo">
						<ButtonComponent type="collapsed">Getting World of Goo</ButtonComponent>
						<ButtonComponent type="collapsed">Levels</ButtonComponent>
						<ButtonComponent type="collapsed">Balls</ButtonComponent>
						<ButtonComponent type="collapsed">Easter Eggs</ButtonComponent>
						<ButtonComponent type="collapsed">FAQ</ButtonComponent>
						<ButtonComponent type="collapsed">Leaderboards</ButtonComponent>
					</CollapsedButtonComponent>
				</li>
				<li>
					<CollapsedButtonComponent title="GooTool">
						<ButtonComponent type="collapsed">About GooTool</ButtonComponent>
						<ButtonComponent type="collapsed">Downloads</ButtonComponent>
						<ButtonComponent type="collapsed">FAQ</ButtonComponent>
						<ButtonComponent type="collapsed">Troubleshooting</ButtonComponent>
					</CollapsedButtonComponent>
				</li>
				<li>
					<CollapsedButtonComponent title="Addins">
						<ButtonComponent type="collapsed">Levels</ButtonComponent>
						<ButtonComponent type="collapsed">Level Packs</ButtonComponent>
						<ButtonComponent type="collapsed">Chapters</ButtonComponent>
						<ButtonComponent type="collapsed">Ball Styles</ButtonComponent>
						<ButtonComponent type="collapsed">Themes</ButtonComponent>
						<ButtonComponent type="collapsed">Utilities</ButtonComponent>
						<ButtonComponent type="collapsed">Samples</ButtonComponent>
					</CollapsedButtonComponent>
				</li>
				<li>
					<CollapsedButtonComponent title="Developers">
						<ButtonComponent type="collapsed">Level Editor</ButtonComponent>
						<ButtonComponent type="collapsed">Addin Format</ButtonComponent>
						<ButtonComponent type="collapsed">Game File Formats</ButtonComponent>
						<ButtonComponent type="collapsed">Image Localisation</ButtonComponent>
						<ButtonComponent type="collapsed">Resources</ButtonComponent>
						<ButtonComponent type="collapsed">FAQ</ButtonComponent>
					</CollapsedButtonComponent>
				</li>
			</ul>
			<ul class="account" style:background-color={theme.object.accountBackground}>
				{#if instance?.myself}
					<li>
						<CollapsedButtonComponent title={instance.myself.username} href="/user/{instance.myself.id}" type="account" float="left">
							<ButtonComponent type="collapsed" href="/user/{instance.myself.id}">Profile</ButtonComponent>
							<ButtonComponent type="collapsed">Inbox</ButtonComponent>
							<ButtonComponent type="collapsed">My Addins</ButtonComponent>
							<ButtonComponent type="collapsed" href="/settings">Settings</ButtonComponent>
							{#if instance.myself.role !== ''}
								<ButtonComponent type="account" href="/panel">Panel</ButtonComponent>
							{/if}
							<ButtonComponent type="critical" onclick={logOut}>Log Out</ButtonComponent>
						</CollapsedButtonComponent>
					</li>
				{:else}
					<li>
						<ButtonComponent type="account" onclick={_ => logonState.active = 'login'}>Login</ButtonComponent>
					</li>
					<li>
						<ButtonComponent type="account" onclick={_ => logonState.active = 'signup'}>Signup</ButtonComponent>
					</li>
				{/if}
			</ul>
		</div>
		<!-- This is the main body-->
		<div id="pageBorders" class="pageBorders" style:background-image="url(/src/lib/assets/themes/{theme.id}/border.png)">
			<div class="page">
				<div class="content" style="min-height: 500px;">
					{#if !instance?.myself || !instance.myself.banned}
						{@render children()}
					{:else}
						<div class="banned">
							<span style:font-size="2em">You have been banned {instance.myself.bannedUntil === 0 ? 'permanently' : `until ${new Date(instance.myself.bannedUntil).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'})}` }.</span>
							{#if instance.myself.bannedReason && instance.myself.bannedReason.length > 0}
								<span>Reason: {instance.myself.bannedReason}</span>
							{/if}
							<ButtonComponent type="critical" onclick={logOut}>Log Out</ButtonComponent>
						</div>
					{/if}
				</div>
			</div>
		</div>
		<div id="bottom" class="bottom" style:background-image="url(/src/lib/assets/themes/{theme.id}/bottom.png)"></div>
	</div>

<LogonComponent />
<WaterComponent />
<footer>footer text foo bar lorem ipsum</footer>

<style>
	@font-face {
		font-family: 'Jost';
		src: url(/fonts/Jost.ttf);
		font-weight: 100 900;
		font-style: normal;
	}
	@font-face {
		font-family: 'Jost';
		src: url(/fonts/Jost-Italic.ttf);
		font-weight: 100 900;
		font-style: italic;
	}

	:global(:root) {
		font-size: 13.5px;
	}

	:global(*) {
		font-family: "Jost";
		font-weight: 600;
		letter-spacing: -0.03em;
	}

	:global(b, strong) {
		font-weight: 800;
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
		padding: 5px 10px;
		margin-bottom: 7px;
        border-top: 2px solid #fff2;
        border-bottom: 2px solid #0004;
        border-radius: 10px;
		gap: 5px;
	}
	.account {
		display: flex;
		list-style-type: none;
		padding: 5px 10px;
		position: absolute;
		right: 40px;
		margin-bottom: 7px;
		border-radius: 10px;
        border-top: 2px solid #fff2;
        border-bottom: 2px solid #0004;
		gap: 5px;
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

			.banned {
				display: flex;
				padding: 16px;
				flex-direction: column;
				align-items: center;
				gap: 16px;
			}
		}
	}
	.bottom {
		background-repeat: no-repeat;
		height: 335px;
		background-size: contain;
		width: 100%;
	}

	footer {
		display: block;
		text-align: center;
		position: absolute;
		color: #fff;
		bottom: 16px;
		width: 100%;
		min-width: 1020px;
	}
</style>
