import shutil
import os

src_dir = r"C:\Users\DELL\.gemini\antigravity-ide\brain\9f6accb9-2132-46b7-ae67-570de547cc8d"
dest_dir = r"d:\sabrimala\frontend\public\images"

print("Files in brain_dir:")
try:
    for f in os.listdir(src_dir):
        if "media__" in f:
            print(f)
except Exception as e:
    print("Error listing dir:", e)

files = [
    ("media__1780554768290.jpg", "event1.jpg"),
    ("media__1780554783421.jpg", "event2.jpg"),
    ("media__1780554796215.jpg", "event3.jpg"),
    ("media__1780554810535.jpg", "event4.jpg"),
    ("media__1780554824620.jpg", "event5.jpg")
]

if not os.path.exists(dest_dir):
    os.makedirs(dest_dir, exist_ok=True)

for src, dest in files:
    src_path = os.path.join(src_dir, src)
    dest_path = os.path.join(dest_dir, dest)
    if os.path.exists(src_path):
        try:
            shutil.copy(src_path, dest_path)
            print(f"Copied {src} to {dest} successfully.")
        except Exception as e:
            print(f"Failed to copy {src}: {e}")
    else:
        print(f"Source file {src} does not exist at {src_path}")
