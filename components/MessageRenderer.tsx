'use client';

import { useMemo, useEffect, useState } from 'react';
// Provide a fallback for katex in case it's not available
let katex: any;
try {
  katex = require('katex');
  require('katex/dist/katex.min.css');
} catch (e) {
  console.warn('KaTeX not available, using fallback');
  katex = {
    renderToString: (latex: string) => `<code>${latex}</code>`
  };
}

interface MessageRendererProps {
  content: string;
  isStreaming?: boolean;
}

// Simple HTML sanitizer as fallback
function basicSanitize(html: string): string {
  // Remove script tags and event handlers while preserving other HTML
  let sanitized = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/data:text\/html/gi, '');
  
  // Remove potentially dangerous attributes but keep safe HTML structure
  sanitized = sanitized.replace(/(<[^>]+)\s+(onclick|onload|onerror|onmouseover|onfocus|onblur|onchange|onsubmit)=[^>\s]*/gi, '$1');
  
  return sanitized;
}

export default function MessageRenderer({ content, isStreaming }: MessageRendererProps) {
  const [DOMPurify, setDOMPurify] = useState<any>(null);

  useEffect(() => {
    // Load DOMPurify only on client side with fallback
    if (typeof window !== 'undefined') {
      import('dompurify').then((module) => {
        setDOMPurify(module.default || module);
      }).catch((error) => {
        console.warn('Failed to load DOMPurify, using basic sanitization:', error);
        // We'll use basicSanitize as fallback when DOMPurify is not available
      });
    }
  }, []);

  const processedHTML = useMemo(() => {
    if (!content) return '';

    // Process the content for LaTeX and HTML rendering
    let processedContent = processMessageContent(content);

    // Strip any inline background styles the assistant may have added
    processedContent = stripBackgroundStyles(processedContent);
    
    // Temporary debug log
    if (content.includes('<!DOCTYPE') || content.includes('<html>')) {
      console.log('Processing HTML document:', {
        originalLength: content.length,
        processedLength: processedContent.length,
        originalStart: content.substring(0, 100),
        processedStart: processedContent.substring(0, 100)
      });
    }
    
    // Sanitize the HTML to prevent XSS attacks
    let sanitizedHTML = processedContent;
    
    if (DOMPurify && typeof DOMPurify.sanitize === 'function') {
      try {
        sanitizedHTML = DOMPurify.sanitize(processedContent, {
          ALLOWED_TAGS: [
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'p', 'div', 'span', 'br', 'hr',
            'strong', 'b', 'em', 'i', 'u', 's',
            'ul', 'ol', 'li',
            'blockquote', 'pre', 'code',
            'table', 'thead', 'tbody', 'tr', 'th', 'td',
            'a', 'img',
            'sup', 'sub',
            'math', 'mrow', 'mi', 'mo', 'mn', 'mfrac', 'msup', 'msub', 'mroot', 'msqrt'
          ],
          ALLOWED_ATTR: [
            'href', 'src', 'alt', 'title', 'class', 'id',
            'style', 'target', 'rel',
            'colspan', 'rowspan',
            'data-*'
          ],
          ALLOW_DATA_ATTR: true,
          ADD_ATTR: ['target']
        });
      } catch (error) {
        console.warn('DOMPurify sanitization failed, using basic sanitization:', error);
        sanitizedHTML = basicSanitize(processedContent);
      }
    } else {
      // Use basic sanitization as fallback - but still process HTML
      sanitizedHTML = basicSanitize(processedContent);
    }

    return sanitizedHTML;
  }, [content, DOMPurify]);



  return (
    <div 
      className="message-content text-sm leading-relaxed bg-transparent"
      style={{
        wordBreak: 'break-word',
        overflowWrap: 'break-word',
        color: 'white !important'
      }}
    >
      {/* Enforce transparent backgrounds for any nested elements */}
      <style>{`
        .message-content, .message-content * {
          background: transparent !important;
          background-color: transparent !important;
          background-image: none !important;
          box-shadow: none !important;
        }
      `}</style>
      {processedHTML ? (
        <div 
          dangerouslySetInnerHTML={{ __html: processedHTML }}
          style={{
            color: 'white',
            backgroundColor: 'transparent'
          }}
        />
      ) : (
        <div style={{ color: 'white' }}>{content}</div>
      )}
      {isStreaming && (
        <span className="inline-block w-2 h-5 bg-purple-400 ml-1 animate-pulse"></span>
      )}
    </div>
  );
}

// Process message content to handle LaTeX and improve HTML structure
function processMessageContent(content: string): string {
  if (!content) return '';

  // Check if content is already HTML or if it's plain text that needs to be converted
  let processedContent = content;
  // Consider it HTML only if it looks like an HTML document or starts with a tag
  const isLikelyHTML = /(<!DOCTYPE\s+html)|<html\b|<body\b|^\s*<\w+/i.test(content.trim());

  // First, clean up any leading/trailing whitespace and line breaks
  processedContent = content.replace(/^(\s|<br\s*\/?>)*|(\s|<br\s*\/?>)*$/gi, '');

  // Handle content that starts with HTML DOCTYPE or tags
  if (processedContent.includes('<!DOCTYPE html>') || processedContent.includes('<html>')) {
    // Extract content from full HTML document
    const bodyMatch = processedContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
      processedContent = bodyMatch[1];
    } else {
      // If no body tag, try to extract content after head tag
      const headEndMatch = processedContent.match(/<\/head>\s*([\s\S]*?)(?:<\/html>|$)/i);
      if (headEndMatch) {
        processedContent = headEndMatch[1].replace(/<\/?body[^>]*>/gi, '');
      } else {
        // Fallback: remove DOCTYPE and html/head tags
        processedContent = processedContent
          .replace(/<!DOCTYPE[^>]*>/gi, '')
          .replace(/<\/?html[^>]*>/gi, '')
          .replace(/<head[\s\S]*?<\/head>/gi, '')
          .replace(/<\/?body[^>]*>/gi, '');
      }
    }
    // Clean up the extracted content
    processedContent = processedContent.replace(/^(\s|<br\s*\/?>)*|(\s|<br\s*\/?>)*$/gi, '');
  } else if (processedContent.trim().startsWith('<')) {
    // Regular HTML content - remove common wrapper tags
    processedContent = processedContent
      .replace(/^<html><body>|<\/body><\/html>$/g, '')
      .replace(/^<body>|<\/body>$/g, '')
      .replace(/^<html>|<\/html>$/g, '');
  } else {
    // Plain text content - convert to HTML
    processedContent = processedContent
      .split('\n\n')
      .map(paragraph => paragraph.trim())
      .filter(paragraph => paragraph.length > 0)
      .map(paragraph => `<p>${paragraph.replace(/\n/g, '<br>')}</p>`)
      .join('\n');
  }
  
  // Convert LaTeX delimiters to KaTeX-friendly format
  // Inline math: $...$ or \(...\)
  processedContent = processedContent.replace(/\$([^$]+)\$/g, (match, latex) => {
    try {
      // Check if katex is available
      if (katex && typeof katex.renderToString === 'function') {
        const rendered = katex.renderToString(latex.trim(), {
          displayMode: false,
          throwOnError: false,
          strict: false,
          trust: true,
          macros: {
            "\\vec": "\\mathbf{#1}",
            "\\unit": "\\mathrm{#1}",
          }
        });
        return rendered;
      } else {
        // Fallback if katex is not available
        return `<code class="latex-inline">${latex}</code>`;
      }
    } catch (error) {
      console.warn('LaTeX rendering error:', error);
      return `<code class="latex-error">${latex}</code>`;
    }
  });

  // Display math: $$...$$ or \[...\]
  processedContent = processedContent.replace(/\$\$([^$]+)\$\$/g, (match, latex) => {
    try {
      // Check if katex is available
      if (katex && typeof katex.renderToString === 'function') {
        const rendered = katex.renderToString(latex.trim(), {
          displayMode: true,
          throwOnError: false,
          strict: false,
          trust: true,
          macros: {
            "\\vec": "\\mathbf{#1}",
            "\\unit": "\\mathrm{#1}",
          }
        });
        return `<div class="math-display">${rendered}</div>`;
      } else {
        // Fallback if katex is not available
        return `<div class="latex-display"><code>${latex}</code></div>`;
      }
    } catch (error) {
      console.warn('LaTeX rendering error:', error);
      return `<div class="latex-error"><code>${latex}</code></div>`;
    }
  });

  // Handle \[...\] display math
  processedContent = processedContent.replace(/\\\[([^\]]+)\\\]/g, (match, latex) => {
    try {
      // Check if katex is available
      if (katex && typeof katex.renderToString === 'function') {
        const rendered = katex.renderToString(latex.trim(), {
          displayMode: true,
          throwOnError: false,
          strict: false,
          trust: true
        });
        return `<div class="math-display">${rendered}</div>`;
      } else {
        // Fallback if katex is not available
        return `<div class="latex-display"><code>${latex}</code></div>`;
      }
    } catch (error) {
      console.warn('LaTeX rendering error:', error);
      return `<div class="latex-error"><code>${latex}</code></div>`;
    }
  });

  // Handle \(...\) inline math
  processedContent = processedContent.replace(/\\\(([^)]+)\\\)/g, (match, latex) => {
    try {
      // Check if katex is available
      if (katex && typeof katex.renderToString === 'function') {
        const rendered = katex.renderToString(latex.trim(), {
          displayMode: false,
          throwOnError: false,
          strict: false,
          trust: true
        });
        return rendered;
      } else {
        // Fallback if katex is not available
        return `<code class="latex-inline">${latex}</code>`;
      }
    } catch (error) {
      console.warn('LaTeX rendering error:', error);
      return `<code class="latex-error">${latex}</code>`;
    }
  });

  // Improve code formatting (transparent background) and render HTML fences as HTML
  processedContent = processedContent.replace(/```(\w+)?\n?([\s\S]*?)```/g, (match, language, code) => {
    const langRaw = (language || '').toString();
    const langLower = langRaw.toLowerCase();
    const trimmed = code.trim();
    const looksHTML = langLower === 'html' || /<html\b/i.test(trimmed) || /^<\w+/i.test(trimmed);
    if (looksHTML) {
      // Return as HTML (will be sanitized later in the pipeline)
      return trimmed;
    }
    const langAttr = langRaw ? ` data-language="${langRaw}"` : '';
    return `<pre class="code-block p-4 rounded-lg overflow-x-auto my-3 text-gray-100" style="background: transparent;"${langAttr}><code>${escapeHtml(trimmed)}</code></pre>`;
  });

  // Improve inline code (transparent background)
  processedContent = processedContent.replace(/`([^`]+)`/g, '<code class="inline-code px-1 py-0.5 rounded text-sm" style="background: transparent; color: #fff;">$1</code>');

  // Add proper styling classes to elements ONLY for plain-text converted content
  if (!isLikelyHTML) {
    processedContent = processedContent.replace(/<h([1-6])>/g, '<h$1 class="font-bold text-white mb-2 mt-4">');
    processedContent = processedContent.replace(/<p>/g, '<p class="mb-2 text-gray-100">');
    processedContent = processedContent.replace(/<ul>/g, '<ul class="list-disc list-inside mb-2 text-gray-100">');
    processedContent = processedContent.replace(/<ol>/g, '<ol class="list-decimal list-inside mb-2 text-gray-100">');
    processedContent = processedContent.replace(/<li>/g, '<li class="mb-1">');
    processedContent = processedContent.replace(/<blockquote>/g, '<blockquote class="border-l-4 border-purple-400 pl-4 italic text-gray-200 my-2">');
    processedContent = processedContent.replace(/<strong>/g, '<strong class="font-bold text-white">');
    processedContent = processedContent.replace(/<em>/g, '<em class="italic text-gray-200">');
  }

  return processedContent;
}



// Utility function to escape HTML
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Remove background-related inline styles and classes from HTML snippets
function stripBackgroundStyles(html: string): string {
  if (!html) return html;

  let out = html;

  // 1) Remove inline background styles (background, background-color)
  out = out.replace(/style\s*=\s*"([^"]*)"/gi, (match: string, styleValue: string) => {
    // split by ; and filter out background properties
    const filtered = styleValue
      .split(';')
      .map((s: string) => s.trim())
      .filter((s: string) => s && !/^background(-color)?\s*:/i.test(s))
      .join('; ');
    return filtered
      ? `style="${filtered}"`
      : '';
  });

  // 2) Remove inline background styles in single-quoted attributes
  out = out.replace(/style\s*=\s*'([^']*)'/gi, (match: string, styleValue: string) => {
    const filtered = styleValue
      .split(';')
      .map((s: string) => s.trim())
      .filter((s: string) => s && !/^background(-color)?\s*:/i.test(s))
      .join('; ');
    return filtered
      ? `style='${filtered}'`
      : '';
  });

  // 3) Remove Tailwind bg-* tokens from class attributes
  out = out.replace(/class\s*=\s*"([^"]*)"/gi, (match: string, classValue: string) => {
    const filtered = classValue
      .split(/\s+/)
      .filter((token: string) => token && !/^bg(-|$)/.test(token))
      .join(' ');
    return `class="${filtered}"`;
  });

  out = out.replace(/class\s*=\s*'([^']*)'/gi, (match: string, classValue: string) => {
    const filtered = classValue
      .split(/\s+/)
      .filter((token: string) => token && !/^bg(-|$)/.test(token))
      .join(' ');
    return `class='${filtered}'`;
  });

  // 4) Remove background declarations inside <style> blocks
  out = out.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, (block) => {
    return block.replace(/background(-color)?\s*:\s*[^;!}]+(!important)?\s*;?/gi, '');
  });

  return out;
}