<script>
    import ButtonComponent from "./ButtonComponent.svelte";

    let {
        children,
        title,
        onclick = () => {},
        href,
        type = "default",
        float = "right"
    } = $props();
</script>

<div class="root">
    <ButtonComponent onclick={onclick} href={href} type={type}>{title}</ButtonComponent>
    <div class="collapsed" style:right={float === "left" ? 0 : null}>
        {@render children()}
    </div>
</div>

<style>
    .root {
        position: relative;
    }

    .collapsed {
        padding-top: 2px;
        display: flex;
        flex-direction: column;
        position: absolute;
        width: max-content;

        :global(*:not(:hover)) + &:not(:hover) {
            display: none;
        }

        & > :global(*) {
            border-radius: 0;

            &:first-child {
                border-top-left-radius: 8px;
                border-top-right-radius: 8px;
            }

            &:last-child {
                border-bottom-left-radius: 8px;
                border-bottom-right-radius: 8px;
            }
        }
    }
</style>