import { countries } from "@goofans/shared";

const flagAssets = new Map(await Promise.all(Array.from(countries, async country => [country, (await import(`#lib/assets/flags/${country.toLowerCase()}.png`)).default])));

export default flagAssets;