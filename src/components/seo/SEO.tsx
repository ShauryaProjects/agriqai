interface SEOProps {
  title: string
  description: string
  canonicalUrl?: string
}

export default function SEO({ title, description, canonicalUrl }: SEOProps) {
  const fullTitle = `${title} — AgriQ.ai`
  const canonical = canonicalUrl ? `https://agriq.ai${canonicalUrl}` : undefined

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </>
  )
}
