from docx import Document
from pathlib import Path

def extract(input_path='Resume.docx', output_path='src/assets/document/resume_text.txt'):
    p = Path(input_path)
    if not p.exists():
        print(f"Input file not found: {input_path}")
        return 1

    doc = Document(p)
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open('w', encoding='utf8') as f:
        for para in doc.paragraphs:
            text = para.text.strip()
            if text:
                f.write(text + "\n")
        for table in doc.tables:
            for row in table.rows:
                row_text = ' | '.join(cell.text.strip() for cell in row.cells)
                if row_text.strip():
                    f.write(row_text + '\n')
    print('Wrote', out)
    return 0

if __name__ == '__main__':
    import sys
    sys.exit(extract())
