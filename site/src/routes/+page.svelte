<script>
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

    let status = $state("Waiting...");
    let instance = null;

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