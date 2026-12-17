# Build just the Debug host from the same CMake inputs, outside the Release tree.
from pathlib import Path
import subprocess as sp,os,sys,shutil
root=Path.cwd()
arch=sys.argv[1]
assert arch in ('x64','arm64')
base=Path(f'e2e/native-ui/.crossbind/build/App-Release/win32-{arch}-mt-release')
out=Path(__file__).resolve().parent/('debug-'+arch)
out.mkdir(exist_ok=True)
image=sp.check_output(['node','--input-type=module','-e',"import {getDockerImage} from './core/crossbind/src/utils/pullDockerImage.js';console.log(getDockerImage('windows'))"],text=True).strip()
relative='/tmp/crossbind/live/'
# CMake can store the toolchain as FILEPATH or consume it during configuration.
# Specify the Windows target explicitly instead of relying on its cache type.
triple = {'x64':'x86_64', 'arm64':'aarch64'}[arch]
params=[f'-DCMAKE_TOOLCHAIN_FILE=/opt/crossbind/windows/{triple}-w64-mingw32.cmake']
for line in (base/'CMakeCache.txt').read_text().splitlines():
 if ':UNINITIALIZED=' in line and line.startswith('CROSSBIND_'):
  params.append('-D'+line.replace(':UNINITIALIZED=','='))
mounts=[]
for p in ('extensions','core/embind-jsi','e2e/native-ui/probes','e2e/native-ui/.crossbind/build'):
 mounts+=['-v',str(root/p)+':'+relative+p+':ro']
cmd=['docker','run','--rm','--network','none','--cap-drop','ALL','--security-opt','no-new-privileges=true','-u',str(os.getuid())+':'+str(os.getgid()),*mounts,'-v',str(out)+':/work','-w','/work','--entrypoint','sh',image,'-ec',
 'cp '+relative+str(base)+'/crossbind_app.h /work/ && cmake '+relative+'extensions/app/cpp -DCMAKE_BUILD_TYPE=Debug "$@" && cmake --build . -j4','cmake',*params]
sp.run(cmd,check=True)

dest=root/'e2e/native-ui/dist'/('crossbind-e2e-native-ui-win32-'+arch)
shutil.copyfile(out/'crossbind-e2e-native-ui.exe',dest/'debug.exe')
