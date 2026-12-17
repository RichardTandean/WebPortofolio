import { about, profile, sameAs, siteUrl, updatedOn } from "@/content/site";

/**
 * Tells search engines that this page is about one person and which profiles
 * are theirs. Only states what the page itself shows.
 * Check changes with https://search.google.com/test/rich-results
 */
const data = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  dateModified: updatedOn,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/images/portrait.webp`,
    jobTitle: profile.jobTitle,
    description: profile.summary,
    address: { "@type": "PostalAddress", addressLocality: "Tangerang", addressCountry: "ID" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Multimedia Nusantara" },
    knowsLanguage: ["id", "en"],
    knowsAbout: about.skills.flatMap((group) => group.items.split(", ")),
    sameAs,
  },
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no value can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
