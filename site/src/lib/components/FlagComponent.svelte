<script>
    import flagAssets from "#lib/modules/flag-assets.js";
    import { countries } from "@goofans/shared";

    let { country } = $props();
</script>

{#if countries.has(String(country).toUpperCase())}
    <img src={flagAssets.get(String(country).toUpperCase())} alt={country} />
{/if}

<style>
    img {
        height: 0.5em;
        vertical-align: baseline;
    }
</style>