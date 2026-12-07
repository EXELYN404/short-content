import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FontLoader} from '../../assets/fonts/fonts';
import {ASSET_REGISTRY} from '../../assets/registry';
import {Background} from '../../assets/backgrounds/Background';

export type TestHarnessProps = {kind: string; name: string};

/** Renders exactly one library asset on the standard canvas (used by tests + catalog). */
export const TestHarness: React.FC<TestHarnessProps> = ({kind, name}) => {
  const entry = ASSET_REGISTRY.find((a) => a.kind === kind && a.name === name);
  return (
    <AbsoluteFill style={{background: '#050505', color: '#fff', alignItems: 'center', justifyContent: 'center'}}>
      <FontLoader />
      {entry ? entry.render() : <div style={{fontFamily: 'monospace', fontSize: 28}}>MISSING {kind}/{name}</div>}
    </AbsoluteFill>
  );
};
