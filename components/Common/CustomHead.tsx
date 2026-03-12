type Props = {
  title: string;
  description: string;
};

export default function CustomHead({ title, description }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-head-element
    <>
      <title>{title}</title>
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta name="description" content={description} />
      {/* Favicon icons */}
      <link
        rel="icon"
        type="image/x-icon"
        href="/favicon.ico"
        sizes="48x48, 32x32"
      />
      <link rel="icon" type="image/svg+xml" href="/images/ddLogo.svg" />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="48x48"
        href="/favicon-48x48.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="96x96"
        href="/favicon-96x96.png"
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/favicon-192x192.png"
      />
      <link rel="manifest" href="/site.webmanifest" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    </>
  );
}
