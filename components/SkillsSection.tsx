'use client';

import LogoLoop from './LogoLoop';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiVercel,
  SiAmazon,
  SiFigma,
  SiGit,
  SiGithub,
  SiFlutter,
  SiAndroid,
  SiApple,
  SiJest,
  SiCypress,
  SiPython,
  SiGraphql
} from 'react-icons/si';

export function SkillsSection() {
  const frontendLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  ];

  const backendLogos = [
    { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
    { node: <SiExpress />, title: "Express", href: "https://expressjs.com" },
    { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
    { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
  ];

  const cloudDevOpsLogos = [
    { node: <SiAmazon />, title: "AWS", href: "https://aws.amazon.com" },
    { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
    { node: <SiVercel />, title: "Vercel", href: "https://vercel.com" },
  ];

  const designToolsLogos = [
    { node: <SiFigma />, title: "Figma", href: "https://www.figma.com" },
    { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
    { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  ];

  const mobileDevLogos = [
    { node: <SiReact />, title: "React Native", href: "https://reactnative.dev" },
    { node: <SiFlutter />, title: "Flutter", href: "https://flutter.dev" },
    { node: <SiAndroid />, title: "Android", href: "https://developer.android.com" },
    { node: <SiApple />, title: "iOS", href: "https://developer.apple.com/ios/" },
  ];

  const testingLogos = [
    { node: <SiJest />, title: "Jest", href: "https://jestjs.io" },
    { node: <SiCypress />, title: "Cypress", href: "https://www.cypress.io" },
    { node: <SiPython />, title: "Python", href: "https://www.python.org" },
    { node: <SiGraphql />, title: "GraphQL", href: "https://graphql.org" },
  ];

  return (
    <section className="max-w-[500px] mt-16">
      <h2 className="text-section-title mb-8">
        Skills
      </h2>
      
      {/* Frontend - Direction: Left */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">Frontend</h3>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={frontendLogos}
            speed={100}
            direction="left"
            logoHeight={50}
            gap={32}
            pauseOnHover
            scaleOnHover
            fadeOut={false}
            ariaLabel="Frontend technologies"
          />
        </div>
      </div>

      {/* Backend - Direction: Right */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">Backend</h3>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={backendLogos}
            speed={80}
            direction="right"
            logoHeight={50}
            gap={32}
            pauseOnHover
            scaleOnHover
            fadeOut={false}
            ariaLabel="Backend technologies"
          />
        </div>
      </div>

      {/* Cloud/DevOps - Direction: Left */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">Cloud & DevOps</h3>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={cloudDevOpsLogos}
            speed={90}
            direction="left"
            logoHeight={50}
            gap={32}
            pauseOnHover
            scaleOnHover
            fadeOut={false}
            ariaLabel="Cloud and DevOps tools"
          />
        </div>
      </div>

      {/* Design & Tools - Direction: Right */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">Design & Tools</h3>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={designToolsLogos}
            speed={110}
            direction="right"
            logoHeight={50}
            gap={32}
            pauseOnHover
            scaleOnHover
            fadeOut={false}
            ariaLabel="Design and development tools"
          />
        </div>
      </div>

      {/* Mobile Development - Direction: Left */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">Mobile</h3>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={mobileDevLogos}
            speed={85}
            direction="left"
            logoHeight={50}
            gap={32}
            pauseOnHover
            scaleOnHover
            fadeOut={false}
            ariaLabel="Mobile development technologies"
          />
        </div>
      </div>

      {/* Testing - Direction: Right */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold mb-4 text-center">Testing & Quality Assurance</h3>
        <div style={{ height: '80px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={testingLogos}
            speed={95}
            direction="right"
            logoHeight={50}
            gap={32}
            pauseOnHover
            scaleOnHover
            fadeOut={false}
            ariaLabel="Testing and QA tools"
          />
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
