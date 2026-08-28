import React from 'react';
import { Hero3DScene, Hero3DSceneProps } from './Hero3DScene';

export type EarthSceneProps = Hero3DSceneProps;

export const EarthScene: React.FC<EarthSceneProps> = (props) => {
  return <Hero3DScene {...props} />;
};
