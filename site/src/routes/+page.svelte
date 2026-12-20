<script>
    import ButtonComponent from "#lib/components/ButtonComponent.svelte";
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

<span>Status: {status}</span><br />

<ButtonComponent>button</ButtonComponent>
<ButtonComponent type="account">button</ButtonComponent>
<ButtonComponent type="critical">button</ButtonComponent>