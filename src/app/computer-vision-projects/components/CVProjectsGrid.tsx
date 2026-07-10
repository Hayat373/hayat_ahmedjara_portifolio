'use client';

import React, { useEffect, useRef, useState } from 'react';

// BENTO GRID AUDIT
// 5 cards: DepthAware, MultiCamera, PoseEstimation, FallDetection, ThermalNight
// Row 1: [col-1: DepthAware cs-1] [col-2: MultiCamera cs-1]
// Row 2: [col-1: PoseEstimation cs-1] [col-2: FallDetection cs-1]
// Row 3: [col-1-2: ThermalNight cs-2 col-span-full]
// Placed 5/5 cards ✓

const cvProjects = [
{
  id: 'depth-aware',
  title: 'Depth-Aware Detection System',
  subtitle: 'Real-time object detection + metric depth estimation',
  description:
  'Combines YOLO11 object detection with Depth-Anything V2 to produce real-time bounding boxes augmented with accurate metric depth values. Enables precise spatial awareness for robotics and autonomous navigation.',
  tech: ['YOLO11', 'Depth-Anything V2', 'PyTorch', 'OpenCV'],
  features: ['Metric depth per detection', 'Real-time 30fps', 'Sub-meter accuracy'],
  color: 'var(--primary)',
  icon: '👁️',
  tag: 'Detection + Depth',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f54ca09-1764641538726.png",
  imageAlt: 'Futuristic computer vision interface with depth data overlays, dark blue digital environment, glowing cyan detection boxes on objects',
  colSpan: 1
},
{
  id: 'multi-camera',
  title: 'Multi-Camera Tracking System',
  subtitle: 'Persistent object tracking across multiple views',
  description:
  'ByteTrack-powered system that maintains consistent object IDs as targets move across overlapping and non-overlapping camera fields of view. Built for surveillance and crowd analytics.',
  tech: ['YOLO11', 'ByteTrack', 'Python', 'OpenCV'],
  features: ['Cross-camera ID persistence', 'Multi-view fusion', 'Low-latency pipeline'],
  color: '#A78BFA',
  icon: '📡',
  tag: 'Multi-Camera',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f5c07a24-1773014827977.png",
  imageAlt: 'Multiple security camera feeds on dark monitors, deep shadows, dim blue-tinted control room, atmospheric low-key lighting',
  colSpan: 1
},
{
  id: 'pose-estimation',
  title: '3D Pose Estimation & Action Recognition',
  subtitle: 'Real-time human pose visualization',
  description:
  'Uses YOLO11 Pose to extract 17-keypoint skeleton data and classify actions: Walking, Sitting, Falling, Running. Outputs 3D joint coordinates for biomechanical analysis.',
  tech: ['YOLO11 Pose', 'PyTorch', 'MediaPipe', 'OpenCV'],
  features: ['17-keypoint skeleton', 'Action classification', '3D joint coordinates'],
  color: '#22C55E',
  icon: '🦾',
  tag: 'Pose + Action',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1adb4688f-1778667850187.png",
  imageAlt: 'Silhouette of person with glowing skeleton pose overlay, dark studio environment, minimal dim background, neon green joint markers',
  colSpan: 1
},
{
  id: 'fall-detection',
  title: 'Fall Detection System',
  subtitle: 'Real-time safety monitoring for elderly care',
  description:
  'Monitors skeletal keypoint trajectories to detect fall events within 200ms. Triggers real-time alerts for caregivers. Designed for deployment in nursing homes and assisted living facilities.',
  tech: ['YOLO11 Pose', 'Alert System', 'Python', 'OpenCV'],
  features: ['200ms detection latency', 'Caregiver alerts', 'False positive filtering'],
  color: '#F59E0B',
  icon: '🛡️',
  tag: 'Safety AI',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_196adaf7a-1783693929277.png",
  imageAlt: 'Healthcare monitoring interface with alert indicators, dark clinical room, amber warning lights, deep shadows on walls',
  colSpan: 1
},
{
  id: 'thermal-night',
  title: 'Thermal Night Vision Detection System',
  subtitle: 'Low-light person detection using thermal imaging',
  description:
  'Processes thermal infrared camera feeds to detect and track people in complete darkness. Adapts YOLO11 for thermal domain with custom preprocessing pipeline. Used in perimeter security and search-and-rescue scenarios.',
  tech: ['YOLO11', 'Thermal Image Processing', 'PyTorch', 'OpenCV', 'IR Camera SDK'],
  features: ['Works in total darkness', 'Thermal domain adaptation', 'Perimeter security ready', 'Search & rescue deployment'],
  color: '#EF4444',
  icon: '🌡️',
  tag: 'Thermal Vision',
  image: "https://images.unsplash.com/photo-1700545438493-f1957b2dc269",
  imageAlt: 'Thermal infrared night vision image, dark forest environment, deep blacks and shadows, faint warm human silhouettes in total darkness',
  colSpan: 2
}];


function ProjectCard({ project, isWide = false }: {project: typeof cvProjects[0];isWide?: boolean;}) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      className="relative rounded-2xl overflow-hidden project-card-hover cursor-pointer group"
      style={{
        background: 'var(--card)',
        border: `1px solid ${hovered ? project.color + '40' : 'rgba(0, 229, 255, 0.08)'}`,
        transition: 'border-color 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
        boxShadow: hovered ? `0 20px 60px ${project.color}20, 0 0 0 1px ${project.color}20` : 'none'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ height: isWide ? '220px' : '180px' }}>
        
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }} />
        
        {/* Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(6, 15, 30, 0.95) 0%, rgba(6, 15, 30, 0.5) 50%, rgba(6, 15, 30, 0.2) 100%)'
          }} />
        
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: `${project.color}18`,
              border: `1px solid ${project.color}35`,
              color: project.color
            }}>
            
            {project.tag}
          </span>
        </div>
        {/* Icon */}
        <div className="absolute top-4 right-4 text-2xl">{project.icon}</div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-semibold text-base mb-1" style={{ color: 'var(--foreground)' }}>
          {project.title}
        </h3>
        <p className="text-sm mb-3" style={{ color: project.color }}>
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>
          {project.description}
        </p>

        {/* Features */}
        <ul className="flex flex-col gap-1.5 mb-5">
          {project.features.map((f) =>
          <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
              <span className="w-1 h-1 rounded-full" style={{ background: project.color }} />
              {f}
            </li>
          )}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) =>
          <span
            key={t}
            className="px-2.5 py-1 rounded text-xs font-medium"
            style={{
              background: `${project.color}10`,
              border: `1px solid ${project.color}20`,
              color: project.color
            }}>
            
              {t}
            </span>
          )}
        </div>
      </div>

      {/* Hover glow line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          opacity: hovered ? 1 : 0
        }} />
      
    </div>);

}

export default function CVProjectsGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.cv-reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const regularProjects = cvProjects.filter((p) => p.colSpan === 1);
  const wideProject = cvProjects.find((p) => p.colSpan === 2);

  return (
    <section
      ref={sectionRef}
      className="py-16 px-6 md:px-12 relative"
      style={{ borderTop: '1px solid rgba(0, 229, 255, 0.06)' }}>
      
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <p
          className="cv-reveal text-xs uppercase tracking-widest font-semibold mb-10"
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            color: 'var(--muted-foreground)'
          }}>
          
          5 Computer Vision Systems
        </p>

        {/* Bento grid */}
        {/* Row 1+2: 2-col grid for first 4 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* col-1: DepthAware cs-1 */}
          <div
            className="cv-reveal"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
            
            <ProjectCard project={cvProjects[0]} />
          </div>
          {/* col-2: MultiCamera cs-1 */}
          <div
            className="cv-reveal"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
            
            <ProjectCard project={cvProjects[1]} />
          </div>
          {/* col-1: PoseEstimation cs-1 */}
          <div
            className="cv-reveal"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
            
            <ProjectCard project={cvProjects[2]} />
          </div>
          {/* col-2: FallDetection cs-1 */}
          <div
            className="cv-reveal"
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
            
            <ProjectCard project={cvProjects[3]} />
          </div>
        </div>

        {/* Row 3: ThermalNight col-span-full */}
        {wideProject &&
        <div
          className="cv-reveal"
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
          }}>
          
            <ProjectCard project={wideProject} isWide />
          </div>
        }
      </div>
    </section>);

}