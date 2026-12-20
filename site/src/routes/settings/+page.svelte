<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { theme, themes } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            if (!instance.sessionId) window.location.href = '/login';
        } catch (e) {}
    });
</script>

{#if instance}
    Theme: <select onchange={e => theme.setTheme(e.target.value)} value={theme.id}>
        {#each themes.entries() as [id, object]}
            <option value={id}>{object.name}</option>
        {/each}
    </select>
{/if}

<style>
    
</style>