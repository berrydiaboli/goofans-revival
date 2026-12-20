import { countries } from "@goofans/shared";

const flagAssets = new Map(Array.from(countries, country => [country, async () => {
    return (await import(`#lib/assets/flags/${country.toLowerCase()}.png`)).default;
}]));

export default flagAssets;