/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ScrubVideo } from './components/ScrubVideo';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AgencyDrawer, type DrawerTopic } from './components/AgencyDrawer';

export default function App() {
  const [activeTopic, setActiveTopic] = useState<DrawerTopic | null>(null);

  return (
    <div id="top" className="relative min-h-screen w-full overflow-hidden">
      <ScrubVideo />
      <Navbar
        onSelectSection={(section) => setActiveTopic(section)}
        onResetHome={() => setActiveTopic(null)}
      />
      <Hero onSelectAction={(topic) => setActiveTopic(topic)} />
      <AgencyDrawer
        topic={activeTopic}
        onClose={() => setActiveTopic(null)}
        onSwitchTopic={(topic) => setActiveTopic(topic)}
      />
    </div>
  );
}
