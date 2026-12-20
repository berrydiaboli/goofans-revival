<script>
    import flagAssets from "#lib/modules/flag-assets.js";
    import { countries } from "@goofans/shared";

    let { country } = $props();

    let asset = $state(null);
    $effect(async () => {
        if (countries.has(String(country).toUpperCase())) {
            asset = await flagAssets.get(String(country).toUpperCase())();
        }
    })
</script>

{#if asset}
    <img src={asset} alt={country} />
{/if}

<style>
    img {
        height: 0.5em;
        vertical-align: baseline;
    }
</style>