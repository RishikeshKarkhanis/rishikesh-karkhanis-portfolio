import { Helmet } from "react-helmet-async";

export default function SEO({ title = "Rishikesh Karkhanis | Software Developer", description = "Computer Science (AI & ML) undergraduate, Software Developer and Technical Head at AI Nexus Club. Building full-stack applications, scalable backend systems, and Generative AI solutions.", image = "https://rishikesh-karkhanis-portfolio.vercel.app/og-image.png", url = "https://rishikesh-karkhanis-portfolio.vercel.app" }) {
  return (
    <Helmet>
      {/* Basic SEO */}

      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="author" content="Rishikesh Karkhanis" />
      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={url} />

      {/* Open Graph */}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Rishikesh Karkhanis" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter / X */}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
