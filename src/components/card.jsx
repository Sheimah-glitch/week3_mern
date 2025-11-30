import React from 'react';

export default function Card({ title, body, image, footer }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden transition-transform hover:scale-105">
      {image && <img src={image} alt={title} className="w-full h-48 object-cover" />}
      <div className="p-4">
        {title && <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">{title}</h3>}
        {body && <p className="text-gray-700 dark:text-gray-300">{body}</p>}
      </div>
      {footer && <div className="p-4 border-t border-gray-200 dark:border-gray-700">{footer}</div>}
    </div>
  );
}
