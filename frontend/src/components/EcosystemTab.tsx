import React from 'react';
import { Rocket, Sparkles, Brain, Cpu, Radio, Moon, Shield, Globe } from 'lucide-react';

export const EcosystemTab: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      <div>
        <h2 className="text-3xl font-extrabold text-white flex items-center gap-2">
          <Globe className="w-8 h-8 text-indigo-400" /> The Orbital Cloud Strategic Landscape
        </h2>
        <p className="text-slate-400 text-sm mt-1">From heavy-lift launch enablers to specialized space cloud hyperscalers and radiation-tolerant silicon</p>
      </div>

      {/* Layer 1: Launch & Heavy-Lift */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded bg-pink-500/20 text-pink-300 text-xs font-mono font-bold">LAYER 1</span>
          <h3 className="text-xl font-bold text-white">Heavy-Lift Launch & Infrastructure Enablers</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">SpaceX (Starship & Starlink)</h4>
                  <p className="text-xs text-slate-400">Vertically integrated launch + orbital laser constellation</p>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Dominant Layer</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              SpaceX operates the complete vertical stack: Starship Block 2/3 (100T-150T payload capacity to LEO), Starlink's global Free-Space Optical (FSO) laser backbone, and Starshield defense infrastructure. Starship's high payload envelope enables full-size data center racks and thick shielding without micro-miniaturization penalties.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Payload/Flight</span>
                <span className="font-bold text-white">100–150T</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Target Cost/kg</span>
                <span className="font-bold text-pink-400">&lt; $200</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Laser Mesh</span>
                <span className="font-bold text-cyan-400">10,000+ Sats</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Blue Origin (New Glenn)</h4>
                  <p className="text-xs text-slate-400">Heavy lift 45T payload with 7-meter fairing capacity</p>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Alternative Heavy</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              New Glenn provides commercial multi-megawatt cluster deployment capabilities with its massive 7-meter payload fairing, giving commercial space data operators redundancy against single-provider launch bottlenecks. Blue Origin has filed for its own 51,600-satellite orbital data center constellation (Mar 2026) and will fly Google's first heavy-lift Suncatcher mission in Q1 2029.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Fairing Diameter</span>
                <span className="font-bold text-white">7.0 Meters</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Payload to LEO</span>
                <span className="font-bold text-blue-400">45 Tons</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Booster Reuse</span>
                <span className="font-bold text-emerald-400">25+ Flights</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2: Dedicated Hyperscalers */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 text-xs font-mono font-bold">LAYER 2</span>
          <h3 className="text-xl font-bold text-white">Orbital Cloud Operators & AI Constellations</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px]">$2.3B Val</span>
            </div>
            <h4 className="font-bold text-white text-base">Starcloud (Lumen Orbit)</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pioneered in-orbit GPU compute with Starcloud-1 (H100 NanoGPT training, Dec 2025). Next is the 8kW Starcloud-2, then Starship-launched Starcloud-3 with NVIDIA Space-1 Vera Rubin modules. FCC application pending for up to 88,000 satellites.
            </p>
            <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1">
              <div><strong>Funding:</strong> $450M (Manhattan West, NVIDIA, Cisco, Benchmark)</div>
              <div><strong>Next Launch:</strong> Starcloud-2 (Jan 2027)</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center">
                <Brain className="w-5 h-5" />
              </div>
              <span className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 font-mono text-[10px]">FCC Authorized</span>
            </div>
            <h4 className="font-bold text-white text-base">SpaceX Project Starmind</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              SpaceX's AI1 mega-constellation, built around NVIDIA Kyber Galaxy (a space-rated Vera Rubin NVL72 rack co-designed with SpaceX). The FCC authorized up to 1 million satellites on 25 Nov 2026.
            </p>
            <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1">
              <div><strong>Node Size:</strong> 20m height / 70m wingspan</div>
              <div><strong>First Deployment:</strong> Q4 2027 (Starship)</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px]">Moonshot</span>
            </div>
            <h4 className="font-bold text-white text-base">Google Project Suncatcher</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Google Research moonshot for fleets of solar-powered TPU satellites linked by free-space optical links. A Planet-built prototype carrying four TPUs launched in Oct 2026 and ran Gemma 4 in orbit.
            </p>
            <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1">
              <div><strong>Silicon:</strong> Google TPUs (Trillium radiation-tested)</div>
              <div><strong>Roadmap:</strong> Twin linked sats (2027) &bull; New Glenn (Q1 2029)</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">EU Sovereign</span>
            </div>
            <h4 className="font-bold text-white text-base">EU ASCEND &amp; Thales–Cisco</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              The Horizon Europe ASCEND study led by Thales Alenia Space (results June 2024) found space data centers feasible for Europe's net-zero and sovereignty goals. In Dec 2026 Thales Alenia Space and Cisco began designing Europe's first orbital computing infrastructure.
            </p>
            <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 space-y-1">
              <div><strong>Capacity Goal:</strong> 1 Gigawatt before 2050</div>
              <div><strong>Full Capability:</strong> Early 2030s (Thales–Cisco)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 3: Silicon & Relays */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 text-xs font-mono font-bold">LAYER 3</span>
          <h3 className="text-xl font-bold text-white">Silicon, Optical Relay & Specialized Nodes</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex items-center space-x-3">
              <Cpu className="w-6 h-6 text-purple-400" />
              <h4 className="font-bold text-white text-base">NVIDIA Space Architecture</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Announced the <strong>Space-1 Vera Rubin Module</strong> (Mar 2026, up to 25x H100 AI compute for space inference) and <strong>Kyber Galaxy</strong> (Dec 2026), a space-rated Vera Rubin NVL72 rack with radiation tolerance and single-event upset recovery, co-designed with SpaceX.
            </p>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex items-center space-x-3">
              <Radio className="w-6 h-6 text-cyan-400" />
              <h4 className="font-bold text-white text-base">Kepler Communications</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Runs the first commercial optical data relay network: 10 Tranche 1 satellites launched in Jan 2026, in commercial service since Aug 2026, with SDA-compatible laser links and on-orbit GPU compute. The 100 Gbps Tranche 2 deploys from 2028.
            </p>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex items-center space-x-3">
              <Moon className="w-6 h-6 text-amber-400" />
              <h4 className="font-bold text-white text-base">Lonestar Data Holdings</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Deploying ultra-secure archival data centers in Lunar lava tubes, creating an off-planet immutable disaster recovery and civilization backup layer.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
