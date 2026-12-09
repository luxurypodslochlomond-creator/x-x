import React, { useEffect } from 'react';
import XEqualsXOpening from '@/components/climate/XEqualsXOpening';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
import XEqualsXWhyTheName from '@/components/climate/XEqualsXWhyTheName';
import XEqualsXClosing from '@/components/climate/XEqualsXClosing';
import XEqualsXPhoneBar from '@/components/climate/XEqualsXPhoneBar';
import PrincipleWell from '@/components/climate/principle/PrincipleWell';
import PrinciplePractice from '@/components/climate/principle/PrinciplePractice';
import PrincipleAccountability from '@/components/climate/principle/PrincipleAccountability';
import PrincipleEvidence from '@/components/climate/principle/PrincipleEvidence';
import PrincipleWorking from '@/components/climate/principle/PrincipleWorking';
import PrincipleActions from '@/components/climate/principle/PrincipleActions';
import '@/components/climate/x-equals-x-page.css';
import '@/components/climate/x-equals-x-connections.css';
import '@/components/climate/principle/principle-page.css';

export default function XEqualsX() {
  useEffect(() => {
    const followHash = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target) return;
      let parent = target.parentElement;
      while (parent && parent !== document.body) {
        if (parent.tagName === 'DETAILS') parent.open = true;
        parent = parent.parentElement;
      }
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);
  return (
    <div id="x-equals-x" className="covenant-page principle-page" data-record-technical>
      <XEqualsXOpening />
      <XEqualsXCollective />
      <PrincipleWell />
      <XEqualsXWhyTheName />
      <PrinciplePractice />
      <PrincipleAccountability />
      <PrincipleEvidence />
      <PrincipleWorking />
      <XEqualsXClosing />
      <PrincipleActions />
      <XEqualsXPhoneBar />
    </div>
  );
}