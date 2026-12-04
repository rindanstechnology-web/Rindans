// app/page.tsx (homepage) — render both schema blocks server-side.
import org from './schema/organization.json';      // contents of 01-organization-schema.jsonld
import software from './schema/software.json';     // contents of 02-software-schema.jsonld

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([org, software]).replace(/</g, '\\u003c') }}
    />
  );
}
