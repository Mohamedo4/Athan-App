from pathlib import Path
import subprocess,shutil,wave
here=Path(__file__).resolve().parent
src=here.parent/'prayer'
wav=here/'takbir.wav'
subprocess.run(['ffmpeg','-v','error','-y','-i',str(src/'madinah.mp3'),'-af','atempo=1.22','-ac','1','-ar','24000','-c:a','pcm_s16le',str(wav)],check=True)
with wave.open(str(wav)) as f:
    length=f.getnframes()/f.getframerate()
    if not 0<length<30:raise ValueError('Check duration')
    print('Notification clip',round(length,2),'seconds')
if (here/'android').exists():
    folder=here/'android/app/src/main/res/raw'
    folder.mkdir(exist_ok=True,parents=True)
    for file in [src/'athan.mp3',wav]:shutil.copy(file,folder)
