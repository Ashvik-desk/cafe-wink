export default function SiteTemplate({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="animate-cw-page-in">{children}</div>;
}
