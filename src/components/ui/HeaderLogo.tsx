/** Header logo: symbol and name, or the symbol alone on the narrowest phones. The link around it carries the label. */
export default function HeaderLogo() {
  return (
    <picture>
      <source media="(max-width: 359px)" srcSet="/symbol.svg" width={512} height={512} />
      <img src="/logo.svg" width={2252} height={512} alt="" className="h-9 w-auto" />
    </picture>
  );
}
