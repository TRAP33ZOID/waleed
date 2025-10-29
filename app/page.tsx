'use client';

import { useEffect, useState } from 'react';
import ColorBends from '@/components/ColorBends';
import { DockDemo } from '@/components/DockDemo';
import { VscHome, VscArchive, VscAccount, VscSettingsGear } from 'react-icons/vsc';

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  // Color palette for light mode (black/dark colors)
  const lightModeColors = ['rgb(0, 0, 0)', 'rgb(26, 26, 26)', 'rgb(51, 51, 51)'];
  
  // Color palette for dark mode (white/light colors)
  const darkModeColors = ['#ffffff', '#f0f0f0', '#e0e0e0'];

  const colors = isDark ? darkModeColors : lightModeColors;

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
          speed={0.3}
          scale={1.2}
          frequency={1.4}
          warpStrength={1.2}
          mouseInfluence={0.8}
          parallax={0.6}
          noise={0.08}
          transparent
        />
      </div>

      {/* Content */}
      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-start py-32 px-16">
  {/* About Section */}
  <section id="about" className="max-w-[500px]">
          <h2
            style={{
              color: 'var(--foreground)',
              fontFamily: 'Inter',
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '-0.01px',
              lineHeight: '20px',
              marginBottom: '16px',
            }}
          >
            About
          </h2>
          <p
            style={{
              color: 'var(--muted-foreground)',
              fontFamily: 'Inter',
              fontSize: '14px',
              letterSpacing: '-0.14px',
              lineHeight: '22px',
            }}
          >
            Hello, I'm Mark, a seasoned UI/UX Designer with over a decade of experience in shaping exceptional digital experiences. My dedication to my craft has led me to create meticulously detailed user interfaces for a diverse range of devices.
          </p>
          <p
            style={{
              color: 'var(--muted-foreground)',
              fontFamily: 'Inter',
              fontSize: '14px',
              letterSpacing: '-0.14px',
              lineHeight: '22px',
              marginTop: '12px',
            }}
          >
            Throughout my career, I've been driven by a passion for combining aesthetics and functionality to craft user interfaces that not only look great but also provide intuitive and seamless interactions.
          </p>
        </section>

        {/* Experience Section */}
        <section className="max-w-[500px] mt-16">
          <h2
            style={{
              color: 'var(--foreground)',
              fontFamily: 'Inter',
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '-0.01px',
              lineHeight: '20px',
              marginBottom: '16px',
            }}
          >
            Experience
          </h2>
          <div className="space-y-8">
            {/* Experience Item 1 */}
            <div className="flex">
              <div
                className="w-[120px] min-w-[120px] pr-4"
                style={{
                  color: 'var(--muted)',
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  letterSpacing: '-0.14px',
                  lineHeight: '22px',
                }}
              >
                2023 — Now
              </div>
              <div className="flex-1">
                <h3
                  style={{
                    color: 'var(--foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: 500,
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                  }}
                >
                  Senior UI Designer at Bolet
                </h3>
                <p
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                    marginTop: '4px',
                  }}
                >
                  Los Angeles, Remote
                </p>
                <p
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                    marginTop: '8px',
                  }}
                >
                  Successfully designed and launched a mobile application that increased user engagement
                </p>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="flex">
              <div
                className="w-[120px] min-w-[120px] pr-4"
                style={{
                  color: 'var(--muted)',
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  letterSpacing: '-0.14px',
                  lineHeight: '22px',
                }}
              >
                2019 — 2023
              </div>
              <div className="flex-1">
                <h3
                  style={{
                    color: 'var(--foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: 500,
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                  }}
                >
                  Product Designer at Eysos International
                </h3>
                <p
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                    marginTop: '4px',
                  }}
                >
                  London
                </p>
                <p
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                    marginTop: '8px',
                  }}
                >
                  Working on a gamification platform empowering over two billion people to unlock their full learning potential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="max-w-[500px] mt-16">
          <h2
            style={{
              color: 'var(--foreground)',
              fontFamily: 'Inter',
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '-0.01px',
              lineHeight: '20px',
              marginBottom: '16px',
            }}
          >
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
                  <h3
                    style={{
                      color: '#fefefe',
                      fontFamily: 'Inter',
                      fontSize: '15px',
                      fontWeight: 500,
                      letterSpacing: '-0.01px',
                      lineHeight: '20px',
                    }}
                  >
                    Redesign at Syrep
                  </h3>
                  <span
                    style={{
                      color: 'var(--muted-foreground)',
                      fontSize: '18px',
                    }}
                  >
                    ↗
                  </span>
                </div>
                <p
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                  }}
                >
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
                  <h3
                    style={{
                      color: '#fefefe',
                      fontFamily: 'Inter',
                      fontSize: '15px',
                      fontWeight: 500,
                      letterSpacing: '-0.01px',
                      lineHeight: '20px',
                    }}
                  >
                    The loyalty program at Kurtis
                  </h3>
                  <span
                    style={{
                      color: '#c7c7c7',
                      fontSize: '18px',
                    }}
                  >
                    ↗
                  </span>
                </div>
                <p
                  style={{
                    color: 'var(--muted-foreground)',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    letterSpacing: '-0.14px',
                    lineHeight: '22px',
                  }}
                >
                  Building an app that rewards you for making eco-friendly choices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="max-w-[500px] mt-16 mb-16">
          <h2
            style={{
              color: 'var(--foreground)',
              fontFamily: 'Inter',
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '-0.01px',
              lineHeight: '20px',
              marginBottom: '16px',
            }}
          >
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
              <p
                style={{
                  color: 'var(--muted-foreground)',
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  letterSpacing: '-0.14px',
                  lineHeight: '22px',
                  marginBottom: '12px',
                  fontStyle: 'italic',
                }}
              >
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
                  <h4
                    style={{
                      color: 'var(--foreground)',
                      fontFamily: 'Inter',
                      fontSize: '14px',
                      fontWeight: 500,
                      letterSpacing: '-0.01px',
                      lineHeight: '20px',
                    }}
                  >
                    Martin Lopez
                  </h4>
                  <p
                    style={{
                      color: 'var(--muted)',
                      fontFamily: 'Inter',
                      fontSize: '12px',
                      letterSpacing: '-0.14px',
                      lineHeight: '18px',
                    }}
                  >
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
    </div>
  );
}
