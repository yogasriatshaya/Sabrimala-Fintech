import re
with open('d:\\sabrimala\\frontend\\src\\pages\\About.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the outer div style
old_div_style = re.compile(r"padding: '8px', \s*background: 'linear-gradient\(135deg, #f97316 0%, #fb923c 100%\)', \s*borderRadius: '24px',\s*boxShadow: '0 10px 25px -5px rgba\(249, 115, 22, 0\.3\)'", re.MULTILINE)
new_div_style = """padding: '6px', 
                  backgroundColor: 'var(--surface-color)', 
                  borderRadius: '20px',
                  boxShadow: '0 10px 30px -5px rgba(37, 99, 235, 0.15), 0 0 0 1px var(--border-color)'"""

content = old_div_style.sub(new_div_style, content)

# Replace the inner img style
old_img_style = re.compile(r"style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}", re.MULTILINE)
new_img_style = "style={{ width: '220px', height: '280px', borderRadius: '14px', objectFit: 'cover', display: 'block' }}"

content = old_img_style.sub(new_img_style, content)

with open('d:\\sabrimala\\frontend\\src\\pages\\About.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')
