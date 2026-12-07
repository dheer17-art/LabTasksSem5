import { createRoot } from 'react-dom/client';

function HelloWorld() {
  const name = 'World';
  const year = new Date().getFullYear();

  return (
    <main>
      <h1>Hello, {name}!</h1>
      <p>Welcome to Task 12. The current year is {year}.</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<HelloWorld />);
