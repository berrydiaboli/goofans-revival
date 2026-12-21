<script>
    import MarkdownIt from "markdown-it";
    import ButtonComponent from "./ButtonComponent.svelte";

    let { content = $bindable(), editable = false, maxlength = -1, onsubmit = () => {} } = $props();
    let editing = $state(false);
    let editContent = $derived(content);

    $effect(() => {
        if (!editable) editing = false;
    })

    const md = new MarkdownIt({
        breaks: true,
        xhtmlOut: true
    });
</script>

<div>
    {#if !editing}
        {@html md.render(content)}
    {:else}
        <textarea bind:value={editContent} maxlength={maxlength}></textarea>
    {/if}

    {#if editable}
        <div class="editButtons">
            {#if !editing}
                <ButtonComponent onclick={() => { editing = true; }}>Edit</ButtonComponent>
            {:else}
                <ButtonComponent onclick={() => { content = editContent; editing = false; onsubmit(content); }}>Submit</ButtonComponent>
                <ButtonComponent type="critical" onclick={() => { editing = false; }}>Cancel</ButtonComponent>
                {#if maxlength > 0}(max {maxlength} characters){/if}
            {/if}
        </div>
    {/if}
</div>

<style>
    div, div :global(*) {
        margin: 0;
    }

    div {
        width: 100%;
    }

    textarea {
        width: 100%;
        field-sizing: content;
        resize: none;
        font-family: monospace;
        font-weight: 500;
        min-height: 4em;
    }

    .editButtons {
        display: flex;
        align-items: center;
        gap: 5px;
    }
</style>