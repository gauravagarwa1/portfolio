"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Server, 
  Layers, 
  Terminal, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles,
  ExternalLink
} from "lucide-react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"backend" | "fullstack" | "cv">("backend");
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("gaurav05gopi@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeSnippets = {
    backend: `// Gaurav Agarwal — Backend Architecture
import { Router } from "express";
import { verifyRole, rateLimiter } from "./auth";
import { ReliefCoordinator } from "./services";

const api = Router();

api.post("/dispatch/aid", 
  rateLimiter({ windowMs: 60000, max: 100 }),
  verifyRole(["NGO", "ADMIN"]),
  async (req, res) => {
    const { pledgeId, coordinates, urgentUnits } = req.body;
    const allocation = await ReliefCoordinator.matchPledge({
      pledgeId,
      geoNear: coordinates,
      priority: "CRITICAL"
    });
    return res.status(200).json({ status: "ALLOCATED", allocation });
  }
);`,
    fullstack: `# VerifAI — Curated Official Search Service
from flask import Blueprint, request, jsonify
from models import OfficialSourceRegistry, db

search_bp = Blueprint("search", __name__)

@search_bp.route("/api/sources", methods=["GET"])
def query_verified_directory():
    category = request.args.get("category", default="ALL")
    jurisdiction = request.args.get("region", default="IN")
    
    records = OfficialSourceRegistry.query.filter_by(
        category=category, 
        is_verified=True
    ).order_by(OfficialSourceRegistry.trust_score.desc()).all()
    
    return jsonify([record.serialize() for record in records])`,
    cv: `# Biometric Verification Pipeline
import cv2
import face_recognition
import numpy as np

def verify_student_frame(frame, registered_encodings):
    rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    faces = face_recognition.face_locations(rgb_frame)
    encodings = face_recognition.face_encodings(rgb_frame, faces)
    
    matches = []
    for face_vec in encodings:
        distances = face_recognition.face_distance(registered_encodings, face_vec)
        best_match_idx = np.argmin(distances)
        if distances[best_match_idx] < 0.52:
            matches.append(best_match_idx)
    return matches`
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & Action Buttons */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 font-mono mb-6 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Entry-Level Opportunities & Internships</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
              Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400">
                Scalable Solutions
              </span>{" "}
              Through Code.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 max-w-2xl">
              I&apos;m <span className="text-white font-semibold">Gaurav Agarwal</span>, an aspiring software developer passionate about backend engineering, full-stack development, and building practical technology solutions.
            </p>

            {/* Key Focus Tags */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-200">
                <Code2 className="w-3.5 h-3.5 text-violet-400" />
                Software Developer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-200">
                <Server className="w-3.5 h-3.5 text-cyan-400" />
                Backend Development
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-200">
                <Layers className="w-3.5 h-3.5 text-purple-400" />
                Full-Stack Development
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-200">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                Python & Java
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-600/25 active:scale-95 group"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/Gaurav_Agarwal_Resume.pdf"
                download="Gaurav_Agarwal_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-slate-200 bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-700 transition-all active:scale-95"
              >
                <Download className="w-4 h-4 text-violet-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors underline-offset-4 hover:underline px-2 py-1"
              >
                Contact Me &rarr;
              </a>
            </div>

            {/* Social & Contact Direct Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60 text-slate-400 text-sm">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">Profiles:</span>
              <a
                href="https://github.com/gauravagarwa1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-700">&bull;</span>
              <a
                href="https://linkedin.com/in/gauravagarwa1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#0a66c2] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-700">&bull;</span>
              <button
                onClick={copyEmail}
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
                title="Click to copy email address"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "gaurav05gopi@gmail.com"}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Sophisticated Code Editor Workspace */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-xl group">
              
              {/* Window Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800/90">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">gaurav-dev-workspace</span>
                </div>

                {/* Editor File Tabs */}
                <div className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-lg border border-slate-800/60 text-[11px] font-mono">
                  <button
                    onClick={() => setActiveTab("backend")}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      activeTab === "backend" ? "bg-violet-600/30 text-violet-300 font-semibold" : "text-slate-400 hover:text-slate-300"
                    }`}
                  >
                    ReliefLink.ts
                  </button>
                  <button
                    onClick={() => setActiveTab("fullstack")}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      activeTab === "fullstack" ? "bg-cyan-600/30 text-cyan-300 font-semibold" : "text-slate-400 hover:text-slate-300"
                    }`}
                  >
                    VerifAI.py
                  </button>
                  <button
                    onClick={() => setActiveTab("cv")}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      activeTab === "cv" ? "bg-purple-600/30 text-purple-300 font-semibold" : "text-slate-400 hover:text-slate-300"
                    }`}
                  >
                    Vision.py
                  </button>
                </div>
              </div>

              {/* Code Content Area */}
              <div className="p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-slate-300 overflow-x-auto min-h-[260px] bg-slate-950/40">
                <pre className="text-slate-300 selection:bg-violet-900 selection:text-white">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>

              {/* Terminal Simulation Tray */}
              <div className="px-4 py-2.5 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-emerald-400 font-medium">Server Running</span>
                  <span className="text-slate-400 hidden sm:inline">| port: 5000</span>
                  <span className="text-slate-400 hidden sm:inline">| latency: 14ms</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Tests: 18 passed</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
