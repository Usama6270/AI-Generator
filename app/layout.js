import './globals.css';

export const metadata = {
  title: 'Fomi AI - Turn your imagination into stunning visuals',
  description: 'AI-powered image and video generation platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
