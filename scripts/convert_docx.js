import fs from 'fs';
import path from 'path';
import mammoth from 'mammoth';

const input = path.resolve(process.cwd(), 'Resume.docx');
const outDir = path.resolve(process.cwd(), 'src/assets/document');
const outputHtml = path.join(outDir, 'resume_from_docx.html');

(async () => {
  try {
    const { value: html } = await mammoth.convertToHtml({ path: input });
    await fs.promises.mkdir(outDir, { recursive: true });
    await fs.promises.writeFile(outputHtml, html, 'utf8');
    console.log('Wrote', outputHtml);
  } catch (err) {
    console.error('Conversion failed:', err);
    process.exit(1);
  }
})();
