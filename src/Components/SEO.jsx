import { Helmet } from "react-helmet-async";

const SEO = ({ title, description, keywords, canonical }) => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "BestLoans",
    "url": "https://bestloans.co.in",
    "logo": "https://bestloans.co.in/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+918484032156",
      "contactType": "customer service"
    }
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
};

export default SEO;
