import shutil
import os

src_satya = r"C:\Users\DELL\.gemini\antigravity-ide\brain\ee81512d-324e-4a99-b649-836315783290\media__1780464225564.png"
dst_satya = r"d:\sabrimala\frontend\public\images\satya.png"

try:
    shutil.copy(src_satya, dst_satya)
    print("Successfully copied satya.png")
except Exception as e:
    print("Failed to copy satya.png:", e)
