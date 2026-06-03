import shutil
import os

src = r"C:\Users\DELL\.gemini\antigravity-ide\brain\84cb60fe-e5f2-406f-8cd2-b597bf422fc5\media__1780478725119.png"
dst = r"d:\sabrimala\frontend\public\images\satya.png"

try:
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy(src, dst)
    print("Successfully copied satya.png")
except Exception as e:
    print("Failed to copy satya.png:", e)

