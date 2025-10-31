import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const renderContent = () => {
    if (!content) return null;

    return content.split('\n').map((line, index) => {
      // Handle unordered lists
      if (line.trim().startsWith('* ')) {
        return (
          <li key={index} className="ml-6 list-disc">
            {line.substring(2)}
          </li>
        );
      }
      
      // Handle bold text with **
      const parts = line.split(/\*\*(.*?)\*\*/g);
      const renderedLine = parts.map((part, i) => {
        return i % 2 === 1 ? <strong key={i}>{part}</strong> : part;
      });

      // Handle empty lines as paragraph breaks
      if (line.trim() === '') {
        return <div key={index} className="h-4" />;
      }

      return <p key={index}>{renderedLine}</p>;
    });
  };

  return <div className="text-slate-600 space-y-2">{renderContent()}</div>;
};

export default MarkdownRenderer;
