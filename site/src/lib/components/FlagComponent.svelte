<script>
    import flagAssets from "#lib/modules/flag-assets.js";
    import { countries } from "@goofans/shared";

    let { country, onclick } = $props();

    let asset = $state(null);
    $effect(async () => {
        if (countries.has(String(country).toUpperCase())) {
            asset = await flagAssets.get(String(country).toUpperCase())();
        }
    })
</script>

{#if asset}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <img class:clickable={onclick !== undefined} src={asset} alt={country} onclick={onclick} />
{/if}

<style>
    img {
        height: 0.5em;
        vertical-align: baseline;

        &.clickable {
            cursor: pointer;
        }
    }
</style>