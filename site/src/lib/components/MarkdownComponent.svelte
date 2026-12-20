<script>
    import MarkdownIt from "markdown-it";

    const { content } = $props();

    const md = new MarkdownIt({
        breaks: true,
        xhtmlOut: true
    });
</script>

<div>{@html md.render(content)}</div>

<style>
    div, div :global(*) {
        margin: 0;
    }
</style>