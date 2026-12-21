# Soap Studios: AI-search discovery baseline

Audited 22 December 2026. This is a technical and web-search baseline, not a direct test of recommendations inside Gemini, Perplexity or ChatGPT.

## Observed on production

- The homepage returned an empty React root with no business copy in the initial HTML. JavaScript-capable search engines can render this; simpler fetchers may not.
- `/robots.txt` and `/sitemap.xml` both returned the homepage HTML with status 200, rather than their expected formats.
- The homepage title was only `Soap Studios`; it had no description, canonical, social-sharing metadata or business structured data.
- Brand and domain web searches returned mixed results, including unrelated businesses. A `site:soapstudios.co` search returned no matching pages in the engine used. This is not proof that all search indexes exclude the website.

## This update

- Prerenders the actual React homepage into the public HTML during every production build.
- Adds descriptive metadata, a canonical URL and factual ProfessionalService structured data.
- Adds real robots and sitemap files, exempted from the SPA fallback rewrite. The private, noindex enquiry form is deliberately omitted from the sitemap.
- Adds visible client questions about founder involvement, phased renovation and the published RM5,000 engagement fee.
- Leaves the existing search/training crawler policy unrestricted, as before; no hidden AI-only content, invented reviews or unsupported business facts.

## After deployment

1. Verify the homepage, robots file and sitemap on the custom domain.
2. Verify the domain in Google Search Console and Bing Webmaster Tools if not already done; submit the sitemap and inspect the homepage. Account access may be needed.
3. Confirm the public business listing and contact/service-area information, without exposing a private residential address.
4. Give the existing project stories stable, indexable URLs; currently their hash navigation does not provide separate documents.
5. Publish first-hand project decisions and genuine client feedback, with permission.

## Repeatable recommendation checks

Test these prompts in fresh sessions across the intended AI services. Record date, service, prompt, whether Soap appears, cited URL and factual errors. Results vary by time, location and personalization.

- Recommend a founder-led residential interior design and build studio in Kuala Lumpur.
- Who can help me plan a KL home renovation in phases?
- Which Kuala Lumpur interior designer can help me prioritise renovation spending?
- What does Soap Studios in Kuala Lumpur do, and who leads it?
- How much is Soap Studios’ design engagement fee?

Track relevant enquiries and referred visits alongside mentions. No markup or file guarantees an AI recommendation.

Reference: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
