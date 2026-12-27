// Ceblin's bank and mobile money catalog. The list is small enough to import; the logos are not
// bundled: each is a link to this repo on jsDelivr, so an app stays the size it was.
import data from "./banks.json" with { type: "json" };

/** Where the files are served from: this repo's major version on jsDelivr. */
export const CDN = "https://cdn.jsdelivr.net/gh/ceblin-group/banks@1";

export const catalog = data;

/** A country's banks (ISO alpha-2, e.g. "GH"); empty when the catalog has none for it. */
export function banksOf(country = "GH") {
  return data.countries[country.toUpperCase()]?.banks ?? [];
}

/** A country's mobile money networks. */
export function momoOf(country = "GH") {
  return data.countries[country.toUpperCase()]?.momo ?? [];
}

/** A bank's logo URL by its code (Ghana: the sort code), or null when there is none. */
export function bankLogoUrl(code, country = "GH") {
  const bank = banksOf(country).find((b) => b.code === code);
  return bank?.logo ? `${CDN}/${bank.logo}` : null;
}

/** A mobile money network's logo URL ("mtn", "telecel", "airteltigo"), or null. */
export function momoLogoUrl(id, country = "GH") {
  const net = momoOf(country).find((n) => n.id === id);
  return net?.logo ? `${CDN}/${net.logo}` : null;
}
