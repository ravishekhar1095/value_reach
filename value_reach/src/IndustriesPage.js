import React from 'react';
import { IndustryGuide } from './HomeGuide';
import { Actions } from './ChannelExperiences';

export default function IndustriesPage() {
  return (
    <div className="reach industry-page">
      <IndustryGuide dedicated />
      <div className="suite suite-wrap suite-section suite-tail">
        <div>
          <h2>Plan a journey for your team</h2>
          <p>Bring a common customer question and the steps your team takes today.</p>
        </div>
        <Actions />
      </div>
    </div>
  );
}
