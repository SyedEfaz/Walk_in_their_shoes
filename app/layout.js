import './globals.css';

export const metadata = {
  title: 'Walk in Their Shoes: A Moral Game of Three Stories',
  description: 'An interactive moral game based on Poe, Gilman and Hemingway.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,600&family=Outfit:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
