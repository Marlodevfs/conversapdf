import { handleConfig, type PolarEnv } from '../../lib/polar-core';

export const onRequestGet = ({ env }: { env: PolarEnv }) => handleConfig(env);
