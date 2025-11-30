import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center mt-auto">
      &copy; {new Date().getFullYear()} My App. All rights reserved.
    </footer>
  );
}
