export const metadata = {
  title: 'React Hooks Practice',
  description: 'A dashboard containing 15 React Hooks exercises',
};

export default function RootLayout({ children }) {
  // Using a dark theme by default, this can be changed in Exercise 11
  return (
    <html lang="en" data-theme="dark">
      <body>
        {children}
      </body>
    </html>
  );
}
