<script>
    import ButtonComponent from "#lib/components/ButtonComponent.svelte";
    import FlagComponent from "#lib/components/FlagComponent.svelte";
    import GooFansInstance from "#lib/modules/goofans-instance.js";
    import { onMount } from "svelte";

    /** @type {import('@goofans/api').default?} */
    let instance = $state(null);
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

<span>Status: {status} <b>bold text</b> <br><i>if you see this you are goo-d!</i></span><br />

<span>flag <FlagComponent country="eu" /></span><br>

<ButtonComponent>button</ButtonComponent>
<ButtonComponent type="account">button</ButtonComponent>
<ButtonComponent type="critical">button</ButtonComponent>