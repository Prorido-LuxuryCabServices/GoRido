const fs = require('fs');
const path = require('path');

const mdPath = path.join(__dirname, '..', 'FULL_STACK_AUDIT_REPORT.md');
const outHtmlPath = path.join(__dirname, '..', 'audit-report.html');

const markdownContent = fs.readFileSync(mdPath, 'utf8');
const safeMarkdown = markdownContent.replace(/<\/script>/gi, '<\\/script>');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GoRido Car Rental — Full-Stack Audit Report</title>
  <link rel="stylesheet" href="./audit-report.css">
  <!-- Marked.js and Highlight.js for rich client rendering -->
  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
</head>
<body>
  <!-- Header Bar -->
  <div style="display: flex; justify-content: space-between; align-items: center; max-width: 1060px; margin: 0 auto 28px; padding: 16px 24px; background: rgba(19, 29, 51, 0.85); border: 1px solid #1e293b; border-radius: 12px; backdrop-filter: blur(12px);" class="no-print">
    <div style="display: flex; align-items: center; gap: 14px;">
      <div style="width: 12px; height: 12px; background: #10b981; border-radius: 50%; box-shadow: 0 0 12px #10b981;"></div>
      <span style="font-weight: 700; color: #f8fafc; font-family: Outfit, sans-serif; font-size: 1.05rem;">GoRido Audit Portal</span>
      <span style="background: rgba(16, 185, 129, 0.15); color: #34d399; padding: 3px 12px; border-radius: 9999px; font-size: 0.8rem; font-weight: 600; border: 1px solid rgba(16, 185, 129, 0.4);">LIVE LOCAL PREVIEW</span>
    </div>
    <div style="display: flex; gap: 12px; align-items: center;">
      <a href="./FULL_STACK_AUDIT_REPORT.md" style="font-size: 0.88rem; color: #94a3b8; text-decoration: none; padding: 8px 14px; border: 1px solid #334155; border-radius: 8px; transition: all 0.2s;">View Raw Markdown</a>
      <button onclick="window.print()" style="
        background: linear-gradient(135deg, #10b981, #059669);
        color: #ffffff;
        border: none;
        padding: 9px 18px;
        border-radius: 8px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35);
      ">
        <span>🖨️ Export to PDF</span>
      </button>
    </div>
  </div>

  <!-- Rendered Content Container -->
  <main id="content" class="markdown-body"></main>

  <!-- Self-contained Markdown payload -->
  <script type="text/markdown" id="raw-markdown">${safeMarkdown}</script>

  <script>
    document.addEventListener('DOMContentLoaded', function() {
      const markdown = document.getElementById('raw-markdown').textContent;
      
      marked.setOptions({
        gfm: true,
        breaks: true,
        highlight: function(code, lang) {
          if (lang && hljs.getLanguage(lang)) {
            try {
              return hljs.highlight(code, { language: lang }).value;
            } catch (e) {}
          }
          return hljs.highlightAuto(code).value;
        }
      });

      document.getElementById('content').innerHTML = marked.parse(markdown);
    });
  </script>
</body>
</html>`;

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log('Successfully compiled audit-report.html from FULL_STACK_AUDIT_REPORT.md');
