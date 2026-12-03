import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setConcurrency(Number(process.env.REMOTION_CONCURRENCY ?? 4));
Config.setOverwriteOutput(true);
