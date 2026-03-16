const Privacy = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="container-wide py-16 md:py-24 max-w-3xl">
      <h1 className="heading-xl mb-4">Privacy Policy</h1>
      <p className="body-md text-muted-foreground mb-8">
        We take the security and privacy of your systems data seriously. This page describes how AntAtlas
        handles information when you use our product.
      </p>
      <div className="space-y-6 body-md text-muted-foreground">
        <p>
          AntAtlas connects to your engineering tooling and infrastructure to build a living map of your
          architecture. We only process data necessary to provide this functionality and follow industry best
          practices for access control, encryption, and observability.
        </p>
        <p>
          For detailed questions about data handling, retention, or regulatory requirements, please contact us
          using the channels provided on the main site and we&apos;ll be happy to discuss your specific needs.
        </p>
      </div>
      <a href="/" className="inline-block mt-10 text-primary underline hover:text-primary/90">
        Back to homepage
      </a>
    </div>
  </div>
);

export default Privacy;

