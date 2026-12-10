import CustomerServicesChat from '@/components/CustomerServicesChat';

// ... bagian atas metadata & font biarkan saja seperti punya kamu ...

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <CustomerServicesChat />
      </body>
    </html>
  );
}