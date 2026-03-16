const Terms = () => (
  <div className="min-h-screen bg-background text-foreground">
    <div className="container-wide py-16 md:py-24 max-w-3xl">
      <h1 className="heading-xl mb-4">Terms of Service</h1>
      <p className="body-md text-muted-foreground mb-8">
        These terms outline the conditions under which you may access and use AntAtlas.
      </p>
      <div className="space-y-6 body-md text-muted-foreground">
        <p>
          AntAtlas is designed to give engineering teams a clear, always up-to-date map of their systems. Any
          use of the product should comply with your organization&apos;s internal security and compliance
          requirements, and you remain responsible for appropriate configuration of access controls.
        </p>
        <p>
          The product is provided as-is during pilots and evaluations. Formal commercial agreements, including
          SLAs and data processing terms, will take precedence over this general description once executed.
        </p>
      </div>
      <a href="/" className="inline-block mt-10 text-primary underline hover:text-primary/90">
        Back to homepage
      </a>
    </div>
  </div>
);

export default Terms;

