import "server-only";
import { site } from "./site";

/**
 * Exact street. Imported only from server components so it stays out of the
 * browser bundle while site.location.showStreetAddress is false.
 * Flip that flag to publish it on the hero, quality plate, footer, and JSON-LD.
 */
const streetAddress = "26-25 123rd St";

export function publishedLocationLine(): string {
  if (site.location.showStreetAddress) {
    return `${streetAddress}, ${site.location.cityLine}`;
  }
  return site.location.cityLine;
}

export function publishedStreet(): string | undefined {
  if (site.location.showStreetAddress) return streetAddress;
  return undefined;
}
