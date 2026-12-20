<script>
    import flagAssets from "#lib/modules/flag-assets.js";
    import { countries } from "@goofans/shared";
    import FlagComponent from "./FlagComponent.svelte";

    let { country = $bindable(), onchange = (country) => {} } = $props();

    let active = $state(false);

    function setCountry(v) {
        country = v;
        active = false;
        onchange(country);
    }
</script>

<div class="root">
    <FlagComponent country={country} onclick={() => {active = !active;}} />
    {#if active}
        <div class="popup">
            {#each countries.values() as v}
                <FlagComponent country={v} onclick={() => setCountry(v)} />
            {/each}
        </div>
    {/if}
</div>

<style>
    .root {
        background-color: #eee;
        height: 0.8em;
        width: 1em;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        position: relative;
    }

    .popup {
        position: absolute;
        left: 0;
        top: 2em;
        background-color: #eee;
        z-index: 100;
        font-size: 20px;
        width: 200px;
        height: 150px;
        padding: 4px;
        border-radius: 8px;
        box-sizing: border-box;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        justify-content: center;
        overflow-y: scroll;
    }
</style>