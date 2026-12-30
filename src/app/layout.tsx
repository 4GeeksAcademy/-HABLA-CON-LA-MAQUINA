import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Habla con la Máquina',
  description: 'Interfaz de chat con API de Groq',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
