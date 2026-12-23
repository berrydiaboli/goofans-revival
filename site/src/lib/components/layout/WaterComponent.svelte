<script>
	import { theme } from "#lib/modules/themes.svelte.js";
    import { onMount } from "svelte";

    const pointAmount = 51;
    const points = Array(pointAmount).fill().map(_ => ({y: 0, vel: 0}));

    function makePath() {
        return `M -50 0 ${points.map((v, i) => `L ${i * (500 / (pointAmount - 1))} ${v.y}`).join(' ')} L 550 0 L 550 150 L 0 150 Z`;
    }
    let path = $state(makePath())

    const stiffness = 75;
    const damping = 0.96;
    const spread = 2;

    onMount(() => {
        let frame;
        let prev = 0;

        function update(now) {
            const dt = Math.min((now - prev) / 1000, 1 / 30);
            prev = now;

            for (let i = 0; i < pointAmount; i++) {
                const p = points[i];
                const acc = -stiffness * p.y;
                p.vel = (p.vel + acc * dt) * Math.pow(damping, dt * 60);
                p.y += p.vel * dt;
            }

            const spreadArray = new Array(pointAmount).fill(0);
            for (let i = 0; i < pointAmount; i++) {
                if (i > 0) {
                    spreadArray[i] += spread * (points[i - 1].y - points[i].y);
                }
                if (i < pointAmount - 1) {
                    spreadArray[i] += spread * (points[i + 1].y - points[i].y);
                }
            }
            for (let i = 0; i < pointAmount; i++) {
                points[i].vel += spreadArray[i] * 60 * dt;
            }

            path = makePath();

            requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        return () => cancelAnimationFrame(update);
    });

    /** @type {SVGElement} */
    let svg;
    function splash(e) {
        const rect = svg.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        const index = Math.round(relX * (pointAmount - 1));
        const y = (rect.bottom - e.clientY) / rect.height * 150 - 50;

        if (index >= 0 && index < pointAmount && Math.abs(points[index].y - y) < Math.abs(e.movementY / rect.height * 200)) {
            const strength = Math.max(Math.min(e.movementY / rect.height * 2000, 250), -250);
            points[index].vel += strength;
        }
    }
</script>

<svg bind:this={svg} viewBox="0 -100 500 150" xmlns="http://www.w3.org/2000/svg" onmousemove={splash} role='img'>
    <path d={path} fill={theme.object.waterColor} />
</svg>

<style>
    svg {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100vmax;
        min-width: 1020px;
    }
</style>