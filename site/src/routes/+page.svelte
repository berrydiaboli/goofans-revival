<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = null;
    let status = $state("Waiting...");

    onMount(async () => {
        try {
            instance = await GooFansInstance();
            status = "Connected!";
        } catch (e) {
            status = "Failed.";
        }
    });
</script>

<span>Status: {status}</span>