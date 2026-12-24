
export const metadata = {
  title: "NOVA CARE RD",
  description: "Marketplace de compras y ventas en República Dominicana",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
