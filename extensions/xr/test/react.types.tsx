import { Box, Sky, Text, XR } from '@crossbind/extension-xr/react';

export const demo = <XR options={{ mode: 'immersive-vr', handTracking: true }}
    onSelect={event => event.target?.id.toString()}
    onStart={(session, scene) => session.render(scene)}
    onFrame={(time, scene) => scene.get(time.toString())}>
    <Sky />
    <Box position={[0, 1, -2]} color="orange" onSelect={event => event.target?.id.toString()} />
    <Text position={[0, 2, -3]}>Score {2}</Text>
</XR>;

export const preview = <XR autoStart options={{ mode: 'preview' }}><Box /></XR>;
export const headset = <XR autoStart options={{ backend: 'native' }}><Box /></XR>;

// @ts-expect-error immersive access requires a user gesture
const invalid = <XR autoStart options={{ mode: 'immersive-vr' }} />;
void invalid;
