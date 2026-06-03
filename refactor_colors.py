import os

files_to_refactor = [
    r"d:\sabrimala\frontend\src\pages\About.jsx",
    r"d:\sabrimala\frontend\src\pages\Products.jsx",
    r"d:\sabrimala\frontend\src\pages\InvestorRelations.jsx",
    r"d:\sabrimala\frontend\src\pages\Notices.jsx",
    r"d:\sabrimala\frontend\src\pages\Careers.jsx",
    r"d:\sabrimala\frontend\src\pages\Contact.jsx"
]

replacements = [
    ("backgroundColor: '#ffffff'", "backgroundColor: 'var(--surface-color)'"),
    ("backgroundColor: '#fff'", "backgroundColor: 'var(--surface-color)'"),
    ("backgroundColor: '#f8fafc'", "backgroundColor: 'var(--bg-color)'"),
    ("background: '#fff'", "background: 'var(--surface-color)'"),
    ("background: '#ffffff'", "background: 'var(--surface-color)'"),
    ("background: '#fcfcfc'", "background: 'var(--bg-color)'"),
    ("background: '#f8fafc'", "background: 'var(--bg-color)'"),
    ("background: 'white'", "background: 'var(--surface-color)'"),
    ("backgroundColor: 'white'", "backgroundColor: 'var(--surface-color)'"),
    ("border: '1px solid #ccc'", "border: '1px solid var(--border-color)'"),
    ("background: '#ccc'", "background: 'var(--border-color)'"),
    ("background: '#555'", "background: 'var(--surface-color)'"),
    ("color: '#666'", "color: 'var(--text-muted)'"),
    ("color: '#555'", "color: 'var(--text-main)'"),
    ("color: '#333'", "color: 'var(--text-main)'"),
    ("color: '#111827'", "color: 'var(--text-main)'"),
    ("color: '#6B7280'", "color: 'var(--text-muted)'"),
    ("border: '1px solid #e0e0e0'", "border: '1px solid var(--border-color)'"),
    ("borderTop: '1px solid #eee'", "borderTop: '1px solid var(--border-color)'"),
    ("borderBottom: '1px solid #eee'", "borderBottom: '1px solid var(--border-color)'"),
    ("rgba(255,255,255,0)", "transparent"),
    ("border: '1px solid #E5E7EB'", "border: '1px solid var(--border-color)'"),
    ("border: '1px solid var(--secondary-blue)'", "border: '1px solid var(--border-color)'"),
    
    # New replacements for director cards and biography sections
    ("color: '#0f172a'", "color: 'var(--text-main)'"),
    ("color: '#475569'", "color: 'var(--text-muted)'"),
    ("color: '#64748b'", "color: 'var(--text-muted)'"),
    ("border: '1px solid #e2e8f0'", "border: '1px solid var(--border-color)'"),
    ("border: '1px solid rgba(243, 244, 246, 0.8)'", "border: '1px solid var(--border-color)'")
]

for file_path in files_to_refactor:
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        orig_content = content
        for target, replacement in replacements:
            content = content.replace(target, replacement)
        
        if content != orig_content:
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"Refactored {os.path.basename(file_path)}")
        else:
            print(f"No changes in {os.path.basename(file_path)}")
    else:
        print(f"File not found: {file_path}")
