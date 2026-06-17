/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Briefcase,
  GraduationCap,
  Globe,
  Mail,
  Linkedin,
  Instagram,
  Search,
  FileText,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  Check,
  Copy,
  Plus,
  Upload,
  ChevronRight,
  MapPin,
  Sparkles,
  Award,
  Calendar,
  X,
  UserCheck,
  Building
} from 'lucide-react';
import { trishaProfileData, Skill } from './data';
import avatarImg from './assets/images/professional_avatar_1781678620833.jpg';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  
  // Custom uploaded portrait logic for live preview in application
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Interactive Skill Insight State
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(trishaProfileData.skills[0]);
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<'all' | 'digital' | 'psychology'>('all');
  
  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Scroll Listener for Sticky Navigation highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'what-i-do', 'experience', 'education', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedLink('email');
    setTimeout(() => setCopiedLink(null), 2500);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setUploadedPhoto(objectUrl);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  const filteredSkills = trishaProfileData.skills.filter(skill => {
    if (skillCategoryFilter === 'all') return true;
    return skill.category === skillCategoryFilter;
  });

  return (
    <div className="min-h-screen bg-rose-50/20 text-slate-800 antialiased font-sans xl:pb-12 selection:bg-pink-100 selection:text-pink-800">
      
      {/* Decorative top header accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-pink-300 via-pink-400 to-rose-400 sticky top-0 z-50"></div>

      {/* Modern Navigation Header */}
      <header className="sticky top-1.5 z-40 bg-white/75 backdrop-blur-md border-b border-rose-100/50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-1.5 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white font-bold font-display shadow-sm shadow-pink-200">
              TP
            </span>
            <div className="flex flex-col">
              <span className="font-display font-bold text-slate-900 tracking-tight leading-none group-hover:text-pink-600 transition-colors">
                Trisha Paul
              </span>
              <span className="text-[10px] text-slate-400 leading-normal tracking-wide mt-0.5">
                Internet Presence Executive
              </span>
            </div>
          </a>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'about', label: 'About' },
              { id: 'what-i-do', label: 'What I Do' },
              { id: 'experience', label: 'Experience' },
              { id: 'education', label: 'Education' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' },
            ].map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-pink-50 text-pink-700 shadow-sm shadow-pink-100/50'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-rose-50/40'
                }`}
              >
                {section.label}
              </a>
            ))}
          </nav>

          {/* CTA Header Link */}
          <div>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full border border-rose-100 text-xs font-semibold hover:border-pink-400 hover:text-pink-600 hover:bg-pink-100/30 transition-all text-slate-650 active:scale-95 block"
            >
              Let's Connect
            </a>
          </div>
        </div>
      </header>

      {/* Floating Sparkle / Grid decorations */}
      <div className="absolute top-0 left-0 right-0 h-[450px] bg-gradient-to-b from-pink-100/30 via-transparent to-transparent pointer-events-none -z-10"></div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-16 md:space-y-24">

        {/* 1. HERO SECTION */}
        <section id="hero" className="pt-8 md:pt-16 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Narrative Block */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 py-1 px-3.5 bg-pink-50 rounded-full text-pink-700 text-xs font-semibold tracking-wide border border-pink-100 shadow-sm animate-pulse">
                  <Sparkles className="w-3.5 h-3.5" /> Currently at {trishaProfileData.personal.currentCompany}
                </span>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-slate-950 leading-tight tracking-tight mt-4">
                  Hi, I am <span className="bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent">Trisha Paul</span>
                </h1>
                
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 font-display tracking-tight mt-3">
                  Internet Presence Executive
                </h2>
              </div>

              <p className="text-slate-605 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {trishaProfileData.personal.aboutIntro}
              </p>

              {/* Badges / Metrics Row */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                <div className="flex items-center gap-2 px-3.5 py-2 bg-white rounded-xl border border-rose-100/60 shadow-xs">
                  <Briefcase className="w-4 h-4 text-pink-400/80" />
                  <span className="text-xs text-slate-600">
                    <strong className="text-slate-900 font-semibold">{trishaProfileData.personal.experienceDuration}</strong> Experience
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 bg-white rounded-xl border border-rose-100/60 shadow-xs">
                  <GraduationCap className="w-4 h-4 text-pink-400/80" />
                  <span className="text-xs text-slate-600">
                    <strong className="text-slate-900 font-semibold">M.Sc. Industrial Psychology</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 bg-white rounded-xl border border-rose-100/60 shadow-xs">
                  <MapPin className="w-4 h-4 text-pink-400/80" />
                  <span className="text-xs text-slate-600">
                    <strong className="text-slate-900 font-semibold">{trishaProfileData.personal.location}</strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#contact"
                  className="w-full sm:w-auto px-6 py-3 bg-pink-500 text-white font-semibold text-sm rounded-xl hover:bg-pink-600 shadow-md shadow-pink-100 hover:shadow-lg transition-all flex items-center justify-center gap-2 group hover:-translate-y-0.5"
                >
                  Let's Connect <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#about"
                  className="w-full sm:w-auto px-6 py-3 bg-white text-slate-700 border border-slate-200 hover:border-pink-300 font-semibold text-sm rounded-xl hover:bg-rose-50/20 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  Read Background Story
                </a>
              </div>
            </div>

            {/* Right Photo Avatar Block with interactive Image Preview Upload */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-88 md:h-88 group">
                
                {/* Floating decor rings */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-pink-200 to-rose-100 opacity-40 blur-lg group-hover:opacity-65 transition-opacity duration-500"></div>
                <div className="absolute inset-0 rounded-full border border-dashed border-pink-200 animate-[spin_40s_linear_infinite]"></div>
                
                {/* Main Circular Profile Photo Container */}
                <div className="relative w-full h-full rounded-full overflow-hidden p-3 bg-white border-2 border-pink-100 shadow-xl flex items-center justify-center">
                  <img
                    src={uploadedPhoto || avatarImg}
                    alt="Trisha Paul Portrait"
                    className="w-full h-full rounded-full object-cover select-none bg-pink-50/35"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Micro Badge */}
                  <div className="absolute bottom-5 right-5 bg-white p-2.5 rounded-full border border-pink-50 shadow-lg text-pink-600 max-w-10 max-h-10 flex items-center justify-center animate-bounce">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>

                {/* Live Image Replacement Widget for Client Preview */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-slate-900 hover:bg-slate-850 text-white text-[11px] font-semibold tracking-wider uppercase shadow-md hover:shadow-lg transition-all whitespace-nowrap"
                    title="Change Photo to your local image to see the preview"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload Your Photo</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              </div>

              {/* Status Note on photo */}
              {uploadedPhoto ? (
                <button 
                  onClick={() => setUploadedPhoto(null)} 
                  className="mt-6 text-xs text-red-500 hover:text-red-700 hover:underline flex items-center gap-1 font-medium"
                >
                  <X className="w-3 h-3" /> Reset to default artwork
                </button>
              ) : (
                <p className="mt-6 text-[11px] text-slate-400 font-medium uppercase tracking-widest text-center">
                  Click 'Upload' to view your photo in this design!
                </p>
              )}
            </div>

          </div>
        </section>

        {/* 2. ABOUT ME SECTION */}
        <section id="about" className="scroll-mt-24">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose-100 shadow-xs relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/20 rounded-full blur-2xl opacity-50 -z-0"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-rose-50/50 rounded-full blur-2xl opacity-40 -z-0"></div>

            <div className="max-w-3xl mx-auto space-y-6 relative z-10 text-center md:text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase text-pink-600 tracking-widest block">
                  Personal Biography
                </span>
                <h2 className="text-3xl font-bold font-display text-slate-900 tracking-tight">
                  About Me
                </h2>
              </div>

              {/* Split introduction highlight */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4 flex justify-center md:justify-start">
                  <div className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100 flex flex-col items-center justify-center text-center w-full max-w-[200px] shadow-3xs">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-pink-600 mb-2">
                      <Brain className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold text-pink-905">Psychology Edge</span>
                    <span className="text-[11px] text-pink-500 mt-1">Applying cognitive theories to digital presence</span>
                  </div>
                </div>
                
                <div className="md:col-span-8 text-slate-650 text-left leading-relaxed space-y-4">
                  <p className="font-semibold text-slate-800 text-base">
                    Understanding online networks begins with understanding people. 
                  </p>
                  <p>
                    {trishaProfileData.personal.detailedAbout}
                  </p>
                  <p>
                    With <strong>1 year and 4 months</strong> of solid focus at Kariwala Industries Ltd, I excel at coordinating brand media and corporate copy. Working as an Internet Presence Executive matches my love for industrial psychology because digital messaging is structured for workplace networks, external stakeholders, and consumer communities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHAT I DO NOW SECTION */}
        <section id="what-i-do" className="scroll-mt-24 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase text-pink-500 tracking-widest block">
              Core Responsibilities
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900 tracking-tight">
              What I Do Now
            </h2>
            <p className="text-slate-500 text-sm">
              Supporting the global business presence of <strong className="text-slate-700">Kariwala Industries Ltd</strong> by synthesizing online-behavior principles with digital strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trishaProfileData.whatIDo.map((job, idx) => {
              // Map icon name to icon component
              const IconComp = {
                'Globe': Globe,
                'Search': Search,
                'FileText': FileText,
                'MessageSquare': MessageSquare,
                'Brain': Brain,
              }[job.iconName] || Globe;

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-rose-100 shadow-xs hover:shadow-md hover:border-pink-200 transition-all duration-300 flex flex-col group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-pink-600 bg-pink-50/60 group-hover:bg-pink-500 group-hover:text-white transition-all mb-4 shadow-3xs">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-pink-600 transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-slate-550 text-sm leading-relaxed mt-2.5 flex-grow">
                    {job.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. WORK EXPERIENCE SECTION */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase text-pink-600 tracking-widest block">
              Career Timeline
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900 tracking-tight">
              Work Experience
            </h2>
            <p className="text-slate-500 text-sm">
              Delivering high-value digital branding solutions in a highly reputable, export-focused manufacturer environment.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Elegant Main Card */}
            <div className="bg-white rounded-3xl border border-rose-100 shadow-xs overflow-hidden">
              <div className="p-6 sm:p-10 border-b border-rose-100 bg-gradient-to-r from-pink-50/15 to-white flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-pink-50 text-pink-700 rounded-2xl shadow-3xs">
                    <Award className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display text-slate-950">
                      {trishaProfileData.experience.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-sm text-slate-650">
                      <span className="flex items-center gap-1 font-semibold text-slate-800">
                        <Building className="w-3.5 h-3.5 text-slate-400" /> {trishaProfileData.experience.company}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3.5 h-3.5" /> {trishaProfileData.experience.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex self-start md:self-center bg-rose-50 text-rose-800 text-xs px-3.5 py-1.5 rounded-full font-bold border border-rose-100 tracking-wide">
                  Total Experience: {trishaProfileData.experience.totalExperience}
                </div>
              </div>

              <div className="p-6 sm:p-10 space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Role Overview & Objective</h4>
                  <p className="text-slate-650 leading-relaxed text-sm sm:text-base">
                    {trishaProfileData.experience.description}
                  </p>
                </div>

                <div className="border-t border-rose-100 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Key Achievements & Operations</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {trishaProfileData.experience.highlights.map((highlight, index) => (
                      <li key={index} className="flex gap-3 items-start p-3 bg-rose-50/10 rounded-xl border border-rose-50/50">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-pink-50 flex items-center justify-center text-pink-600 flex-shrink-0 text-xs font-bold">
                          ✓
                        </span>
                        <span className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. EDUCATION SECTION */}
        <section id="education" className="scroll-mt-24 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase text-pink-600 tracking-widest block">
              Academic Background
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900 tracking-tight">
              Education
            </h2>
            <p className="text-slate-500 text-sm">
              Applying the psychology of human communication, workplace efficiency, and brand awareness directly to tech landscapes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {trishaProfileData.education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col relative group"
              >
                {/* Visual marker inside and card accent top */}
                <div className={`h-1.5 w-full ${idx === 0 ? 'bg-pink-500' : 'bg-rose-400'}`}></div>

                <div className="p-6 sm:p-8 flex-grow flex flex-col space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="p-3 bg-pink-50/30 rounded-xl text-pink-600">
                      <GraduationCap className="w-6 h-6" />
                    </span>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                      {edu.duration}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold font-display text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {edu.field}
                    </p>
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed flex-grow">
                    {edu.description}
                  </p>
                  
                  {/* Applied Psychology micro insight label */}
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-pink-600 bg-pink-50/50 px-2.5 py-1 rounded-md">
                      <Plus className="w-3 h-3" /> Core: Applied Behavioral Analysis
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase text-pink-600 tracking-widest block">
              My Expertise Matrix
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900 tracking-tight">
              Skills & Competencies
            </h2>
            <p className="text-slate-500 text-sm">
              My skills focus on digital presence, social media growth, paid advertising, website editing, communication, and creating simple one-page websites.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left list and tab selector */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-rose-50/40 border border-rose-50 rounded-xl">
                {[
                  { value: 'all', label: 'All Stack' },
                  { value: 'digital', label: 'Digital Presence' },
                  { value: 'psychology', label: 'Psychology Knowledge' },
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setSkillCategoryFilter(tab.value as any)}
                    className={`flex-grow md:flex-neutral text-xs px-3.5 py-2 rounded-lg font-medium transition-all ${
                      skillCategoryFilter === tab.value
                        ? 'bg-white text-pink-700 shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Grid of Tags */}
              <div className="flex flex-wrap gap-2.5">
                {filteredSkills.map((skill, index) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedSkill(skill)}
                      className={`text-xs sm:text-sm px-4 py-2.5 rounded-xl font-semibold border transition-all text-left flex items-center justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white border-pink-500 shadow-md shadow-pink-100'
                          : 'bg-rose-50/15 hover:bg-rose-50/40 text-slate-700 border-rose-100/60'
                      }`}
                    >
                      <span>{skill.name}</span>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-0.5 text-pink-200' : 'text-slate-400'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right details box */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {selectedSkill ? (
                  <motion.div
                     key={selectedSkill.name}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -10 }}
                     transition={{ duration: 0.2 }}
                     className="p-6 bg-rose-50/10 rounded-2xl border border-rose-100 flex-grow flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-rose-100 pb-3">
                        <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full ${
                          selectedSkill.category === 'digital'
                            ? 'bg-pink-100/70 text-pink-800'
                            : selectedSkill.category === 'psychology'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          {selectedSkill.category} perspective
                        </span>
                        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-pink-500 border border-rose-100 text-xs">
                          ★
                        </div>
                      </div>

                      <h3 className="text-xl font-bold font-display text-slate-900">
                        {selectedSkill.name}
                      </h3>
                      <p className="text-slate-655 text-sm sm:text-base leading-relaxed">
                        {selectedSkill.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-rose-100">
                      <p className="text-xs text-pink-600 italic font-medium flex items-center gap-1 bg-white p-2.5 rounded-lg border border-pink-50 shadow-2xs">
                        <span className="not-italic text-sm">💡</span> 
                        How I use this in my internet presence role at Kariwala Industries.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full bg-rose-50/5 border border-dashed border-rose-200 rounded-2xl flex flex-col items-center justify-center text-center p-6 text-slate-400">
                    <Search className="w-8 h-8 mb-2 text-pink-300" />
                    <p className="text-sm">Click a skill tag to inspect details.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* 7. CONTACT / SOCIAL LINKS SECTION */}
        <section id="contact" className="scroll-mt-24 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase text-pink-600 tracking-widest block">
              Digital Connection point
            </span>
            <h2 className="text-3xl font-bold font-display text-slate-900 tracking-tight">
              Get In Touch & Socials
            </h2>
            <p className="text-slate-500 text-sm">
              Interested in digital visibility, content coordination, or applied psychology? Drop a line or connect instantly on social platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
            
            {/* Left Column: Social Hub & Quick Connect */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xs space-y-6">
                <h3 className="text-lg font-bold font-display text-slate-950">
                  Connect on Social Media
                </h3>
                <p className="text-sm text-slate-500 leading-normal">
                  Find my profiles or send an direct inquiry. Use placeholder links for now.
                </p>

                {/* Structured Social Media Action Hub Grid */}
                <div className="space-y-3.5">
                  {trishaProfileData.socialLinks.map((link, index) => {
                    // Match Lucide Icon
                    const IconObj = {
                      'Email': Mail,
                      'LinkedIn': Linkedin,
                      'Instagram': Instagram,
                      'Quora': MessageSquare,
                    }[link.platform] || Mail;

                    return (
                      <div
                        key={index}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-rose-50/5 border border-rose-100 hover:bg-rose-50/35 transition-all shadow-3xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2.5 rounded-xl text-white bg-gradient-to-tr ${link.color} shadow-xs`}>
                            <IconObj className="w-4.5 h-4.5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[11px] uppercase tracking-wider font-bold text-pink-400">
                              {link.platform}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-800">
                              {link.label}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {link.platform === 'Email' && (
                            <button
                              onClick={() => handleCopyEmail(trishaProfileData.personal.email)}
                              className="p-2 bg-white hover:bg-pink-50 border border-rose-100 rounded-xl hover:border-pink-200 transition-all text-slate-500 hover:text-pink-600 active:scale-95"
                              title="Copy Email address to clipboard"
                            >
                              {copiedLink === 'email' ? (
                                <Check className="w-3.5 h-3.5 text-rose-600 animate-scale" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-white hover:bg-rose-100/20 border border-rose-100 rounded-xl text-slate-500 hover:text-pink-600 transition-all active:scale-95"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Instant message panel */}
              <div className="bg-gradient-to-tr from-pink-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
                <h3 className="text-lg font-bold font-display tracking-tight flex items-center gap-1.5 text-pink-100">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-400"></span> Open to Collaboration
                </h3>
                <p className="text-xs text-pink-200 leading-relaxed md:max-w-xs">
                  Available for strategic content coordination queries and online visibility recommendations. Focus: Corporate brand support and Applied behavioral consulting.
                </p>
                <div className="pt-2 border-t border-pink-850 text-[10px] text-pink-150 uppercase tracking-wider">
                  Kariwala Industries Ltd Corporate Hub
                </div>
              </div>
            </div>

            {/* Right Column: Contact Message Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-100 shadow-xs relative">
                
                <h3 className="text-lg font-bold font-display text-slate-950 mb-6">
                  Send a Direct Message
                </h3>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="form-name" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Your Name <span className="text-pink-600">*</span>
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-rose-100 text-slate-800 text-sm focus:border-pink-400 focus:ring-2 focus:ring-pink-100 focus:outline-hidden transition-all bg-rose-50/5"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="form-email" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Email Address <span className="text-pink-600">*</span>
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-rose-100 text-slate-800 text-sm focus:border-pink-400 focus:ring-2 focus:ring-pink-100 focus:outline-hidden transition-all bg-rose-50/5"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="form-sub" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Subject
                    </label>
                    <input
                      id="form-sub"
                      type="text"
                      placeholder="Opportunity or brand consultation query"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-rose-100 text-slate-800 text-sm focus:border-pink-400 focus:ring-2 focus:ring-pink-100 focus:outline-hidden transition-all bg-rose-50/5"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="form-msg" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Message <span className="text-pink-600">*</span>
                    </label>
                    <textarea
                      id="form-msg"
                      rows={4}
                      required
                      placeholder="Hi Trisha, I would love to talk about professional digital presence..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-rose-100 text-slate-800 text-sm focus:border-pink-400 focus:ring-2 focus:ring-pink-100 focus:outline-hidden transition-all bg-rose-50/5"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 bg-pink-500 text-white rounded-xl text-sm font-semibold hover:bg-pink-600 shadow-md shadow-pink-100 hover:shadow-lg transition-all flex items-center justify-center gap-2 select-none active:scale-98 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="inline-block w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <span>Submit Message</span>
                    )}
                  </button>
                </form>

                {/* Animated Email Success Overlay Modal popup */}
                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white/95 rounded-3xl flex flex-col items-center justify-center text-center p-6"
                    >
                      <motion.div
                        initial={{ scale: 0.8, y: 15 }}
                        animate={{ scale: 1, y: 0 }}
                        className="w-16 h-16 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center border border-pink-100 mb-4 shadow-sm"
                      >
                        <Check className="w-8 h-8" />
                      </motion.div>
                      
                      <h4 className="text-xl font-bold font-display text-slate-900">
                        Message Simulated Successfully!
                      </h4>
                      <p className="text-slate-550 text-xs sm:text-sm max-w-sm mt-2 leading-relaxed">
                        Thank you for testing the contact form! Since this is a live preview of your static portfolio, your simulated message is recorded successfully in our UI state.
                      </p>
                      
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="mt-6 px-4 py-2 bg-pink-50 text-pink-600 hover:bg-pink-100 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Write another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-16 md:mt-24 border-t border-rose-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5">
            <h4 className="font-display font-bold text-slate-900 tracking-tight">
              Trisha Paul Portfolio
            </h4>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Trisha Paul. All rights reserved. Designed with soft psychology, baby pink details, and professional online brand logic.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#about" className="text-xs font-medium text-slate-400 hover:text-pink-600 transition-colors">Biography</a>
            <a href="#what-i-do" className="text-xs font-medium text-slate-400 hover:text-pink-600 transition-colors">Responsibilities</a>
            <a href="#skills" className="text-xs font-medium text-slate-400 hover:text-pink-600 transition-colors">Expert Stack</a>
            <a href="#contact" className="text-xs font-medium text-slate-400 hover:text-pink-600 transition-colors">Social Hub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
