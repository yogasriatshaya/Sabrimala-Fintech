# pyrefly: ignore [missing-import]
import cv2  # type: ignore
import numpy as np  # type: ignore
import os

# Create output dir (relative to this script's location)
script_dir = os.path.dirname(os.path.abspath(__file__))
out_dir = os.path.join(script_dir, "frontend", "public", "images", "logos")
os.makedirs(out_dir, exist_ok=True)

# Mac equivalent of original source image path (update to matching logo sheet image path)
img_path = os.path.expanduser("~/.gemini/antigravity-ide/brain/bd6b1543-2d38-447b-92f3-3bbc05d094b2/media__1780417442859.png")
img = cv2.imread(img_path)

if img is None:
    print("Could not load image")
    exit(1)

gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
_, thresh = cv2.threshold(gray, 240, 255, cv2.THRESH_BINARY_INV)

# Find contours of the cards
contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

cards = []
for cnt in contours:
    x, y, w, h = cv2.boundingRect(cnt)
    # The cards are roughly rectangular, probably > 100x50 pixels
    if w > 100 and h > 50 and w < img.shape[1]/2:
        cards.append((x, y, w, h))

# Sort cards: first by y (rows), then by x (cols)
# Since y might vary slightly, we cluster by y
cards.sort(key=lambda b: b[1])
rows = []
current_row = []
last_y = -1
for b in cards:
    if last_y == -1 or abs(b[1] - last_y) < 30:
        current_row.append(b)
        last_y = b[1]
    else:
        current_row.sort(key=lambda x: x[0])
        rows.extend(current_row)
        current_row = [b]
        last_y = b[1]
if current_row:
    current_row.sort(key=lambda x: x[0])
    rows.extend(current_row)

ids = [
    'yesbank', 'hdfcbank', 'federalbank', 'csbbank',
    'kmcl', 'finhaat', 'samunnati', 'fwwb',
    'lic', 'acko', 'icicibank', 'southindianbank',
    'mas', 'rblbank', 'bajajfinserv', 'rockland',
    'rarfincare', 'dmi', 'aspire'
]

print(f"Found {len(rows)} cards, expected 19")

for i, (x, y, w, h) in enumerate(rows):
    if i >= len(ids): break
    
    # Crop the top 65% of the card where the logo is
    logo_h = int(h * 0.65)
    logo_crop = img[y+2:y+logo_h, x+2:x+w-2]
    
    out_path = os.path.join(out_dir, f"{ids[i]}.png")
    cv2.imwrite(out_path, logo_crop)
    print(f"Saved {out_path}")
