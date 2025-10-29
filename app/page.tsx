'use client';

import { useEffect, useState } from 'react';
import ColorBends from '@/components/ColorBends';
import { DockDemo } from '@/components/DockDemo';
import AnimatedClock from '@/components/animated-clock';
import SkillsSection from '@/components/SkillsSection';
import RotatingText from '@/components/RotatingText';
import { VscHome, VscArchive, VscAccount, VscSettingsGear } from 'react-icons/vsc';

export default function Home() {
  const COLOR_PRESETS = {
    defaultDark: ['#000000', '#000000', '#000000'],
    defaultLight: ['#FFFFFF', '#FFFFFF', '#FFFFFF'],
    ocean: ['#0077b6', '#00b4d8', '#90e0ef'],
    sunset: ['#ff7b00', '#ffaa00', '#ffc300'],
    forest: ['#38b000', '#70e000', '#9ef01a'],
    neon: ['#ff5c7a', '#8a5cff', '#00ffd1'],
    fuckye: ['#ff0000', '#ff8a00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8a00ff'],
  };

  // Use a default preset, e.g., 'ocean'
  const colors = COLOR_PRESETS.defaultDark;

  const items = [
    { icon: <VscHome size={18} />, label: 'Home', onClick: () => alert('Home!') },
    { icon: <VscArchive size={18} />, label: 'Archive', onClick: () => alert('Archive!') },
    { icon: <VscAccount size={18} />, label: 'Profile', onClick: () => alert('Profile!') },
    { icon: <VscSettingsGear size={18} />, label: 'Settings', onClick: () => alert('Settings!') },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* ColorBends Background */}
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
        <ColorBends
          colors={colors}
          rotation={30}
          autoRotate={0}
          speed={0.2}
          scale={5}
          frequency={1.0}
          warpStrength={1.0}
          mouseInfluence={0}
          parallax={0}
          noise={0.3}
          transparent
        />
      </div>

      {/* Content */}
      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-start py-32 px-16">
  {/* About Section */}
  <section id="about" className="max-w-[500px]">
          <h2 className="text-section-title">
            About
          </h2>
          <p className="text-body">
            Hello, I'm{' '}
            <span className="font-bold">
              Waleed
            </span>{''}
            <span className="text-cyan-300">
              <RotatingText
                texts={['software engineer', 'data analyst', 'designer', 'machine learning']}
                mainClassName="px-2 sm:px-2 md:px-3 text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg inline-block"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2000}
              />
            </span><br />
            with expertise in creating exceptional digital experiences and data-driven solutions.
          </p>
          <p className="text-body" style={{ marginTop: '12px' }}>
            Throughout my career, I've been driven by a passion for combining technical skills with creative problem-solving to develop applications and insights that not only look great but also provide intuitive and seamless user experiences.
          </p>
        </section>

        {/* Experience Section */}
        <section className="max-w-[500px] mt-16">
          <h2 className="text-section-title">
            Experience
          </h2>
          <div className="space-y-8">
            {/* Experience Item 1 */}
            <div className="flex">
              <div className="w-[120px] min-w-[120px] pr-4 text-subtitle">
                2023 — Now
              </div>
              <div className="flex-1">
                <h3 className="text-job-title">
                  Senior UI Designer at Bolet
                </h3>
                <p className="text-subtitle" style={{ marginTop: '4px' }}>
                  Los Angeles, Remote
                </p>
                <p className="text-body" style={{ marginTop: '8px' }}>
                  Successfully designed and launched a mobile application that increased user engagement
                </p>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="flex">
              <div className="w-[120px] min-w-[120px] pr-4 text-subtitle">
                2019 — 2023
              </div>
              <div className="flex-1">
                <h3 className="text-job-title">
                  Product Designer at Eysos International
                </h3>
                <p className="text-subtitle" style={{ marginTop: '4px' }}>
                  London
                </p>
                <p className="text-body" style={{ marginTop: '8px' }}>
                  Working on a gamification platform empowering over two billion people to unlock their full learning potential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <SkillsSection />

        {/* Projects Section */}
        <section className="max-w-[500px] mt-16">
          <h2 className="text-section-title">
            Projects
          </h2>
          <div className="space-y-8">
            {/* Project Item 1 */}
            <div className="flex gap-4">
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  minWidth: '120px',
                  backgroundColor: 'var(--card)',
                  borderRadius: '8px',
                }}
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-project-title">
                    Redesign at Syrep
                  </h3>
                  <span
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '18px',
                    }}
                  >
                    ↗
                  </span>
                </div>
                <p className="text-body">
                  My task was to redesign the current website for Syrep Advertising.
                </p>
              </div>
            </div>

            {/* Project Item 2 */}
            <div className="flex gap-4">
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  minWidth: '120px',
                  backgroundColor: 'var(--card)',
                  borderRadius: '8px',
                }}
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-project-title">
                    The loyalty program at Kurtis
                  </h3>
                  <span
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '18px',
                    }}
                  >
                    ↗
                  </span>
                </div>
                <p className="text-body">
                  Building an app that rewards you for making eco-friendly choices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="max-w-[500px] mt-16 mb-16">
          <h2 className="text-section-title">
            Amazing folks says
          </h2>
          <div className="space-y-6">
            {/* Review Item 1 */}
            <div
              style={{
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--popover)',
              }}
            >
              <p className="text-body text-italic" style={{ marginBottom: '12px' }}>
                "Our app's user engagement and satisfaction levels soared. Mark revamped our user interface. Their attention to detail and commitment to creating a seamless user experience."
              </p>
              <div className="flex items-center gap-3">
                <div
                  style={{
                      width: '40px',
                      height: '40px',
                      minWidth: '40px',
                      backgroundColor: 'var(--card)',
                      borderRadius: '50%',
                    }}
                />
                <div>
                  <h4 className="text-job-title">
                    Martin Lopez
                  </h4>
                  <p className="text-secondary">
                    CEO at Dribbble
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <div className="fixed bottom-0 left-0 right-0 z-20 py-2">
          <div className="flex justify-center">
            <DockDemo />
          </div>
        </div>
      </main>
      <AnimatedClock />
    </div>
  );
}
