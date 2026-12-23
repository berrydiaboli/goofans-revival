<script>
	import { theme } from "#lib/modules/themes.svelte.js";
    import { goto } from '$app/navigation';

	let {
        children,
        onclick = () => {},
        href,
        newtab = false,
        type = "default"
    } = $props();

    function onClickWrapper() {
        if (href) {
            if (newtab) window.open(href, '_blank', 'noopener,noreferrer');
            else goto(href);
        } else {
            onclick();
        }
    }
</script>

<button style:background={theme.object[type + 'ButtonColor']} onclick={onClickWrapper}>
    {@render children()}
</button>

<style>
    button {
        position: relative;
        display: inline-block;
        vertical-align: top;
        font-size: 1em;
        border: none;
        border-top: 2px solid #fff6;
        border-bottom: 2px solid #0008;
        border-radius: 3px;
        padding: 5px 10px;
        color: #000b;
        cursor: pointer;

        &:hover {
            filter: brightness(0.8);
        }

        &:active {
            border-bottom: none;
            margin-top: 2px;
        }
    }
</style>