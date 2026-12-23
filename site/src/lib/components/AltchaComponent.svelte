<script>
    import "altcha";
    import { BACKEND_URL } from "$app/env/public";

    let { value = $bindable(""), verified = $bindable(false) } = $props();

    /** @type {HTMLElement | null} */
    let altcha = $state(null);

    export function reset() {
        value = "";
        verified = false;
        altcha?.reset?.();
    }
</script>

<altcha-widget
    bind:this={altcha}
    challenge="{BACKEND_URL}/auth/altcha"
    style="--altcha-max-width:100%"
    class="root"
    onstatechange={(ev) => {
        const { payload, state } = ev.detail ?? {};
        if (state === "verified") {
            verified = true;
            value = payload ?? "";
        } else {
            verified = false;
            value = "";
        }
    }}
></altcha-widget>

<style>
    .root {
        --altcha-max-width: 100%;
        --altcha-color-base: #0000;
        --altcha-border-color: #0000;
        --altcha-color-base-content: #000;
        font-size: 2em;
        font-weight: 800;
    }
</style>