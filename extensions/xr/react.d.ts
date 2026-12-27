import type { ReactElement, ReactNode } from 'react';
import type { BoxOptions, Scene, SelectEvent, Session, SkyOptions, StartOptions, TextOptions } from './index.js';

export type XRProps = {
    children?: ReactNode;
    className?: string;
    disabled?: boolean;
    enterLabel?: ReactNode;
    exitLabel?: ReactNode;
    onStart?: (session: Session, scene: Scene) => void;
    onEnd?: () => void;
    onError?: (error: unknown) => void;
    onSelect?: (event: SelectEvent) => void;
    /** Web sessions only. Mutate objects on the scene directly for each frame. */
    onFrame?: (timeInMs: number, scene: Scene) => void;
} & (
    | { autoStart?: false; options?: StartOptions }
    | { autoStart: true; options: StartOptions & ({ mode: 'preview'; backend?: 'web' } | { backend: 'native'; mode?: 'immersive-vr' }) }
);
export type BoxProps = BoxOptions;
export type SkyProps = SkyOptions;
export type TextProps = Omit<TextOptions, 'text'> & {
    children: string | number | readonly (string | number)[];
};

export function XR(props: XRProps): ReactElement;
export function Box(props: BoxProps): null;
export function Text(props: TextProps): null;
export function Sky(props: SkyProps): null;
