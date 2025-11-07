import time
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
import scripts.test_wildfire as test

class ReloadHandler(FileSystemEventHandler):
    def on_modified(self, event):
        if event.src_path.endswith("main.py"):
            print("Detected change, rerunning test...")
            test.run_local("functions/wildfire_predictor/test_images/fire_sample.jpg")

observer = Observer()
observer.schedule(ReloadHandler(), path="functions/wildfire_predictor", recursive=True)
observer.start()

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    observer.stop()
observer.join()
