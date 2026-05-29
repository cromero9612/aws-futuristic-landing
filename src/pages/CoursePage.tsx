import { useState, type ReactElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Clock, CheckCircle, ChevronRight, Play, Code2, Video, BookOpen } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';
import { getCertById } from '../data/certifications';
import { getModulesByCert } from '../data/courses';
import { moduleContent } from '../data/moduleContent';
import type { ContentBlock } from '../types';

function VPCDiagram() {
  return (
    <svg viewBox="0 0 520 300" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,153,0,0.7)" />
        </marker>
      </defs>
      {/* VPC border */}
      <rect x="10" y="10" width="500" height="280" rx="8" fill="rgba(0,210,255,0.03)" stroke="rgba(0,210,255,0.25)" strokeWidth="1.5" strokeDasharray="6,3"/>
      <text x="22" y="30" fill="#00d2ff" fontSize="11" fontWeight="bold">VPC (10.0.0.0/16)</text>
      {/* Internet Gateway */}
      <rect x="220" y="35" width="80" height="32" rx="5" fill="rgba(255,153,0,0.1)" stroke="rgba(255,153,0,0.4)" strokeWidth="1"/>
      <text x="260" y="56" fill="#ff9900" fontSize="10" textAnchor="middle" fontWeight="bold">Internet GW</text>
      {/* Internet */}
      <ellipse cx="260" cy="16" rx="36" ry="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      <text x="260" y="20" fill="rgba(255,255,255,0.5)" fontSize="9" textAnchor="middle">Internet</text>
      <line x1="260" y1="28" x2="260" y2="35" stroke="rgba(255,153,0,0.5)" strokeWidth="1.5" markerEnd="url(#arrow)"/>

      {/* Public subnet AZ-a */}
      <rect x="30" y="80" width="210" height="100" rx="6" fill="rgba(0,210,255,0.04)" stroke="rgba(0,210,255,0.2)" strokeWidth="1"/>
      <text x="42" y="96" fill="rgba(0,210,255,0.7)" fontSize="9">Public Subnet — AZ-a (10.0.1.0/24)</text>
      {/* NAT GW */}
      <rect x="50" y="103" width="80" height="30" rx="4" fill="rgba(0,210,255,0.08)" stroke="rgba(0,210,255,0.3)" strokeWidth="1"/>
      <text x="90" y="122" fill="#00d2ff" fontSize="9" textAnchor="middle">NAT Gateway</text>
      {/* EC2 web */}
      <rect x="150" y="103" width="70" height="30" rx="4" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="185" y="122" fill="#ff9900" fontSize="9" textAnchor="middle">EC2 Web</text>
      {/* ALB arrow to EC2 */}
      <text x="50" y="158" fill="rgba(255,255,255,0.4)" fontSize="8">ALB Target Group</text>

      {/* Public subnet AZ-b */}
      <rect x="280" y="80" width="210" height="100" rx="6" fill="rgba(0,210,255,0.04)" stroke="rgba(0,210,255,0.2)" strokeWidth="1"/>
      <text x="292" y="96" fill="rgba(0,210,255,0.7)" fontSize="9">Public Subnet — AZ-b (10.0.2.0/24)</text>
      <rect x="300" y="103" width="80" height="30" rx="4" fill="rgba(0,210,255,0.08)" stroke="rgba(0,210,255,0.3)" strokeWidth="1"/>
      <text x="340" y="122" fill="#00d2ff" fontSize="9" textAnchor="middle">NAT Gateway</text>
      <rect x="400" y="103" width="70" height="30" rx="4" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="435" y="122" fill="#ff9900" fontSize="9" textAnchor="middle">EC2 Web</text>

      {/* Private subnet AZ-a */}
      <rect x="30" y="200" width="210" height="75" rx="6" fill="rgba(157,78,221,0.04)" stroke="rgba(157,78,221,0.2)" strokeWidth="1"/>
      <text x="42" y="215" fill="rgba(157,78,221,0.7)" fontSize="9">Private Subnet — AZ-a (10.0.3.0/24)</text>
      <rect x="50" y="222" width="70" height="30" rx="4" fill="rgba(157,78,221,0.1)" stroke="rgba(157,78,221,0.3)" strokeWidth="1"/>
      <text x="85" y="241" fill="#9d4edd" fontSize="9" textAnchor="middle">RDS Primary</text>
      <rect x="140" y="222" width="70" height="30" rx="4" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="175" y="241" fill="#ff9900" fontSize="9" textAnchor="middle">EC2 App</text>

      {/* Private subnet AZ-b */}
      <rect x="280" y="200" width="210" height="75" rx="6" fill="rgba(157,78,221,0.04)" stroke="rgba(157,78,221,0.2)" strokeWidth="1"/>
      <text x="292" y="215" fill="rgba(157,78,221,0.7)" fontSize="9">Private Subnet — AZ-b (10.0.4.0/24)</text>
      <rect x="300" y="222" width="70" height="30" rx="4" fill="rgba(157,78,221,0.1)" stroke="rgba(157,78,221,0.3)" strokeWidth="1"/>
      <text x="335" y="241" fill="#9d4edd" fontSize="9" textAnchor="middle">RDS Standby</text>
      <rect x="390" y="222" width="70" height="30" rx="4" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="425" y="241" fill="#ff9900" fontSize="9" textAnchor="middle">EC2 App</text>

      {/* Arrows: NAT to Internet */}
      <line x1="90" y1="103" x2="230" y2="67" stroke="rgba(0,210,255,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
      <line x1="340" y1="103" x2="290" y2="67" stroke="rgba(0,210,255,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
      {/* App to RDS */}
      <line x1="175" y1="222" x2="120" y2="222" stroke="rgba(157,78,221,0.4)" strokeWidth="1" markerEnd="url(#arrow)"/>
      <line x1="425" y1="222" x2="370" y2="222" stroke="rgba(157,78,221,0.4)" strokeWidth="1" markerEnd="url(#arrow)"/>
    </svg>
  );
}

function ServerlessDiagram() {
  return (
    <svg viewBox="0 0 520 220" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,153,0,0.7)" />
        </marker>
      </defs>
      {/* User */}
      <circle cx="40" cy="110" r="22" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
      <text x="40" y="106" fill="rgba(255,255,255,0.6)" fontSize="9" textAnchor="middle">👤</text>
      <text x="40" y="118" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Client</text>
      <line x1="62" y1="110" x2="100" y2="110" stroke="rgba(255,153,0,0.5)" strokeWidth="1.5" markerEnd="url(#arr2)"/>

      {/* API GW */}
      <rect x="100" y="88" width="80" height="44" rx="6" fill="rgba(0,210,255,0.08)" stroke="rgba(0,210,255,0.4)" strokeWidth="1.5"/>
      <text x="140" y="108" fill="#00d2ff" fontSize="9" textAnchor="middle" fontWeight="bold">API</text>
      <text x="140" y="120" fill="#00d2ff" fontSize="9" textAnchor="middle">Gateway</text>
      <line x1="180" y1="110" x2="218" y2="110" stroke="rgba(255,153,0,0.5)" strokeWidth="1.5" markerEnd="url(#arr2)"/>

      {/* Lambda */}
      <rect x="218" y="88" width="80" height="44" rx="6" fill="rgba(255,153,0,0.1)" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5"/>
      <text x="258" y="108" fill="#ff9900" fontSize="9" textAnchor="middle" fontWeight="bold">AWS</text>
      <text x="258" y="120" fill="#ff9900" fontSize="9" textAnchor="middle">Lambda</text>

      {/* Fan out arrows */}
      <line x1="298" y1="95" x2="348" y2="68" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr2)"/>
      <line x1="298" y1="110" x2="348" y2="110" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr2)"/>
      <line x1="298" y1="125" x2="348" y2="152" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr2)"/>

      {/* DynamoDB */}
      <rect x="348" y="50" width="80" height="36" rx="5" fill="rgba(157,78,221,0.1)" stroke="rgba(157,78,221,0.4)" strokeWidth="1"/>
      <text x="388" y="71" fill="#9d4edd" fontSize="9" textAnchor="middle">DynamoDB</text>

      {/* SQS */}
      <rect x="348" y="92" width="80" height="36" rx="5" fill="rgba(0,210,255,0.08)" stroke="rgba(0,210,255,0.3)" strokeWidth="1"/>
      <text x="388" y="113" fill="#00d2ff" fontSize="9" textAnchor="middle">SQS Queue</text>

      {/* S3 */}
      <rect x="348" y="134" width="80" height="36" rx="5" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="388" y="155" fill="#ff9900" fontSize="9" textAnchor="middle">S3 Bucket</text>

      {/* Worker Lambda triggered by SQS */}
      <line x1="428" y1="110" x2="468" y2="110" stroke="rgba(0,210,255,0.4)" strokeWidth="1.5" markerEnd="url(#arr2)"/>
      <rect x="468" y="92" width="44" height="36" rx="5" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="490" y="108" fill="#ff9900" fontSize="8" textAnchor="middle">Worker</text>
      <text x="490" y="120" fill="#ff9900" fontSize="8" textAnchor="middle">Lambda</text>
    </svg>
  );
}

function HADiagram() {
  return (
    <svg viewBox="0 0 520 260" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arr3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,153,0,0.6)" />
        </marker>
      </defs>
      {/* Route 53 */}
      <ellipse cx="260" cy="22" rx="80" ry="18" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5"/>
      <text x="260" y="26" fill="#ff9900" fontSize="10" textAnchor="middle" fontWeight="bold">Route 53 (DNS)</text>
      <line x1="260" y1="40" x2="260" y2="58" stroke="rgba(255,153,0,0.5)" strokeWidth="1.5" markerEnd="url(#arr3)"/>

      {/* CloudFront */}
      <rect x="180" y="58" width="160" height="34" rx="6" fill="rgba(0,210,255,0.07)" stroke="rgba(0,210,255,0.35)" strokeWidth="1.5"/>
      <text x="260" y="79" fill="#00d2ff" fontSize="10" textAnchor="middle" fontWeight="bold">CloudFront (CDN)</text>
      <line x1="260" y1="92" x2="260" y2="112" stroke="rgba(255,153,0,0.5)" strokeWidth="1.5" markerEnd="url(#arr3)"/>

      {/* ALB */}
      <rect x="180" y="112" width="160" height="34" rx="6" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5"/>
      <text x="260" y="133" fill="#ff9900" fontSize="10" textAnchor="middle" fontWeight="bold">ALB (Load Balancer)</text>

      {/* Split to AZs */}
      <line x1="200" y1="146" x2="135" y2="168" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr3)"/>
      <line x1="320" y1="146" x2="385" y2="168" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr3)"/>

      {/* AZ-a */}
      <rect x="30" y="168" width="200" height="80" rx="6" fill="rgba(0,210,255,0.03)" stroke="rgba(0,210,255,0.2)" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="130" y="184" fill="rgba(0,210,255,0.6)" fontSize="9" textAnchor="middle">Availability Zone A</text>
      <rect x="50" y="192" width="70" height="28" rx="4" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="85" y="210" fill="#ff9900" fontSize="9" textAnchor="middle">EC2 / ECS</text>
      <rect x="140" y="192" width="70" height="28" rx="4" fill="rgba(157,78,221,0.1)" stroke="rgba(157,78,221,0.3)" strokeWidth="1"/>
      <text x="175" y="210" fill="#9d4edd" fontSize="9" textAnchor="middle">RDS Primary</text>

      {/* AZ-b */}
      <rect x="290" y="168" width="200" height="80" rx="6" fill="rgba(0,210,255,0.03)" stroke="rgba(0,210,255,0.2)" strokeWidth="1" strokeDasharray="4,2"/>
      <text x="390" y="184" fill="rgba(0,210,255,0.6)" fontSize="9" textAnchor="middle">Availability Zone B</text>
      <rect x="310" y="192" width="70" height="28" rx="4" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.3)" strokeWidth="1"/>
      <text x="345" y="210" fill="#ff9900" fontSize="9" textAnchor="middle">EC2 / ECS</text>
      <rect x="400" y="192" width="70" height="28" rx="4" fill="rgba(157,78,221,0.1)" stroke="rgba(157,78,221,0.3)" strokeWidth="1"/>
      <text x="435" y="210" fill="#9d4edd" fontSize="9" textAnchor="middle">RDS Standby</text>

      {/* RDS sync */}
      <line x1="210" y1="206" x2="400" y2="206" stroke="rgba(157,78,221,0.3)" strokeWidth="1" strokeDasharray="3,2"/>
      <text x="305" y="248" fill="rgba(157,78,221,0.5)" fontSize="8" textAnchor="middle">Sync replication</text>
    </svg>
  );
}

function PipelineDiagram() {
  const steps = [
    { label: 'CodeCommit', sub: 'Source', color: '#ff9900' },
    { label: 'CodeBuild', sub: 'Build+Test', color: '#00d2ff' },
    { label: 'Staging', sub: 'Deploy', color: '#9d4edd' },
    { label: 'Approval', sub: 'Manual', color: '#f59e0b' },
    { label: 'Production', sub: 'Canary', color: '#22c55e' },
  ];
  return (
    <svg viewBox="0 0 520 100" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arr4" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,153,0,0.6)" />
        </marker>
      </defs>
      {steps.map((s, i) => {
        const x = 20 + i * 100;
        return (
          <g key={i}>
            <rect x={x} y="30" width="78" height="44" rx="6" fill={`${s.color}15`} stroke={`${s.color}60`} strokeWidth="1.5"/>
            <text x={x + 39} y="50" fill={s.color} fontSize="9" textAnchor="middle" fontWeight="bold">{s.label}</text>
            <text x={x + 39} y="62" fill={`${s.color}99`} fontSize="8" textAnchor="middle">{s.sub}</text>
            {i < steps.length - 1 && (
              <line x1={x + 78} y1="52" x2={x + 96} y2="52" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr4)"/>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function IAMDiagram() {
  return (
    <svg viewBox="0 0 520 220" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arr5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,153,0,0.6)" />
        </marker>
      </defs>
      {/* AWS Account */}
      <rect x="10" y="10" width="500" height="200" rx="8" fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="5,3"/>
      <text x="22" y="28" fill="rgba(255,255,255,0.4)" fontSize="10">AWS Account</text>
      {/* User */}
      <rect x="30" y="50" width="70" height="50" rx="5" fill="rgba(255,153,0,0.08)" stroke="rgba(255,153,0,0.35)" strokeWidth="1"/>
      <text x="65" y="72" fill="#ff9900" fontSize="9" textAnchor="middle">IAM</text>
      <text x="65" y="84" fill="#ff9900" fontSize="9" textAnchor="middle">User</text>
      {/* Group */}
      <rect x="30" y="120" width="70" height="50" rx="5" fill="rgba(0,210,255,0.08)" stroke="rgba(0,210,255,0.35)" strokeWidth="1"/>
      <text x="65" y="142" fill="#00d2ff" fontSize="9" textAnchor="middle">IAM</text>
      <text x="65" y="154" fill="#00d2ff" fontSize="9" textAnchor="middle">Group</text>
      {/* Arrows to Policy */}
      <line x1="100" y1="75" x2="158" y2="100" stroke="rgba(255,153,0,0.4)" strokeWidth="1" markerEnd="url(#arr5)"/>
      <line x1="100" y1="145" x2="158" y2="120" stroke="rgba(0,210,255,0.4)" strokeWidth="1" markerEnd="url(#arr5)"/>
      {/* Policy */}
      <rect x="158" y="88" width="90" height="44" rx="5" fill="rgba(157,78,221,0.1)" stroke="rgba(157,78,221,0.4)" strokeWidth="1.5"/>
      <text x="203" y="107" fill="#9d4edd" fontSize="9" textAnchor="middle" fontWeight="bold">IAM Policy</text>
      <text x="203" y="120" fill="rgba(157,78,221,0.7)" fontSize="8" textAnchor="middle">(JSON Allow/Deny)</text>
      {/* Arrow to Services */}
      <line x1="248" y1="110" x2="298" y2="80" stroke="rgba(157,78,221,0.4)" strokeWidth="1" markerEnd="url(#arr5)"/>
      <line x1="248" y1="110" x2="298" y2="110" stroke="rgba(157,78,221,0.4)" strokeWidth="1" markerEnd="url(#arr5)"/>
      <line x1="248" y1="110" x2="298" y2="140" stroke="rgba(157,78,221,0.4)" strokeWidth="1" markerEnd="url(#arr5)"/>
      {/* Services */}
      {[{l:'S3', y:65}, {l:'EC2', y:96}, {l:'RDS', y:127}].map((s) => (
        <g key={s.l}>
          <rect x="298" y={s.y} width="60" height="28" rx="4" fill="rgba(255,153,0,0.06)" stroke="rgba(255,153,0,0.25)" strokeWidth="1"/>
          <text x="328" y={s.y+18} fill="rgba(255,153,0,0.8)" fontSize="10" textAnchor="middle" fontWeight="bold">{s.l}</text>
        </g>
      ))}
      {/* Role */}
      <rect x="390" y="60" width="90" height="100" rx="5" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      <text x="435" y="85" fill="rgba(255,255,255,0.5)" fontSize="9" textAnchor="middle">IAM Role</text>
      <rect x="400" y="95" width="70" height="28" rx="4" fill="rgba(255,153,0,0.06)" stroke="rgba(255,153,0,0.2)" strokeWidth="1"/>
      <text x="435" y="113" fill="rgba(255,153,0,0.7)" fontSize="8" textAnchor="middle">EC2 Service</text>
      <line x1="435" y1="123" x2="435" y2="138" stroke="rgba(255,153,0,0.3)" strokeWidth="1" markerEnd="url(#arr5)"/>
      <rect x="400" y="138" width="70" height="28" rx="4" fill="rgba(0,210,255,0.06)" stroke="rgba(0,210,255,0.2)" strokeWidth="1"/>
      <text x="435" y="156" fill="rgba(0,210,255,0.7)" fontSize="8" textAnchor="middle">S3 Bucket</text>
    </svg>
  );
}

function MLDiagram() {
  const stages = [
    { label: 'Data Collection', color: '#00d2ff', icon: '📥' },
    { label: 'Feature Eng.', color: '#9d4edd', icon: '⚙️' },
    { label: 'Model Training', color: '#ff9900', icon: '🧠' },
    { label: 'Evaluation', color: '#f59e0b', icon: '📊' },
    { label: 'Deployment', color: '#22c55e', icon: '🚀' },
    { label: 'Monitoring', color: '#ef4444', icon: '👁' },
  ];
  return (
    <svg viewBox="0 0 520 120" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arr6" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,153,0,0.6)" />
        </marker>
      </defs>
      {stages.map((s, i) => {
        const x = 10 + i * 84;
        return (
          <g key={i}>
            <rect x={x} y="20" width="74" height="70" rx="6" fill={`${s.color}12`} stroke={`${s.color}50`} strokeWidth="1.5"/>
            <text x={x + 37} y="48" fontSize="16" textAnchor="middle">{s.icon}</text>
            <text x={x + 37} y="63" fill={s.color} fontSize="8" textAnchor="middle" fontWeight="bold">{s.label.split(' ')[0]}</text>
            {s.label.split(' ')[1] && <text x={x + 37} y="74" fill={`${s.color}99`} fontSize="8" textAnchor="middle">{s.label.split(' ')[1]}</text>}
            {i < stages.length - 1 && (
              <line x1={x + 74} y1="55" x2={x + 80} y2="55" stroke="rgba(255,153,0,0.4)" strokeWidth="1.5" markerEnd="url(#arr6)"/>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function SecurityDiagram() {
  return (
    <svg viewBox="0 0 520 200" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      {/* Layers */}
      {[
        { y: 10, h: 36, label: 'L7 WAF + CloudFront + Shield Advanced', color: '#ef4444' },
        { y: 56, h: 36, label: 'L4 ALB + Security Groups (stateful)', color: '#f59e0b' },
        { y: 102, h: 36, label: 'L3 Network ACLs + Network Firewall', color: '#ff9900' },
        { y: 148, h: 36, label: 'Data: KMS Encryption + Secrets Manager', color: '#9d4edd' },
      ].map((layer, i) => (
        <g key={i}>
          <rect x="30" y={layer.y} width="460" height={layer.h} rx="6" fill={`${layer.color}08`} stroke={`${layer.color}35`} strokeWidth="1.5"/>
          <circle cx="50" cy={layer.y + layer.h / 2} r="6" fill={`${layer.color}25`} stroke={`${layer.color}60`} strokeWidth="1"/>
          <text x="64" y={layer.y + layer.h / 2 + 4} fill={layer.color} fontSize="10" fontWeight="bold">{layer.label}</text>
        </g>
      ))}
      <text x="260" y="196" fill="rgba(255,255,255,0.25)" fontSize="9" textAnchor="middle">← Defense in Depth: múltiples capas de seguridad →</text>
    </svg>
  );
}

function NetworkDiagram() {
  return (
    <svg viewBox="0 0 520 200" className="w-full max-w-2xl mx-auto" style={{ fontFamily: 'monospace' }}>
      <defs>
        <marker id="arr7" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(0,210,255,0.7)" />
        </marker>
      </defs>
      {/* Transit Gateway */}
      <ellipse cx="260" cy="100" rx="55" ry="45" fill="rgba(255,153,0,0.07)" stroke="rgba(255,153,0,0.4)" strokeWidth="2"/>
      <text x="260" y="96" fill="#ff9900" fontSize="9" textAnchor="middle" fontWeight="bold">Transit</text>
      <text x="260" y="108" fill="#ff9900" fontSize="9" textAnchor="middle">Gateway</text>

      {/* Connected items */}
      {[
        { x: 50, y: 30, label: 'VPC-A', color: '#00d2ff' },
        { x: 50, y: 100, label: 'On-Prem', color: '#9d4edd' },
        { x: 50, y: 170, label: 'VPC-B', color: '#00d2ff' },
        { x: 420, y: 30, label: 'VPC-C', color: '#00d2ff' },
        { x: 420, y: 100, label: 'VPC-D', color: '#00d2ff' },
        { x: 420, y: 170, label: 'VPN', color: '#22c55e' },
      ].map((node, i) => (
        <g key={i}>
          <rect x={node.x} y={node.y - 16} width="70" height="32" rx="5" fill={`${node.color}10`} stroke={`${node.color}40`} strokeWidth="1.5"/>
          <text x={node.x + 35} y={node.y + 6} fill={node.color} fontSize="9" textAnchor="middle" fontWeight="bold">{node.label}</text>
          <line
            x1={node.x < 200 ? node.x + 70 : node.x}
            y1={node.y}
            x2={node.x < 200 ? 205 : 315}
            y2={100}
            stroke={`${node.color}40`}
            strokeWidth="1.5"
            strokeDasharray="4,2"
            markerEnd="url(#arr7)"
          />
        </g>
      ))}
    </svg>
  );
}

function DiagramRenderer({ type, description }: { type: string; description: string }) {
  const diagrams: Record<string, ReactElement> = {
    vpc: <VPCDiagram />,
    serverless: <ServerlessDiagram />,
    ha: <HADiagram />,
    pipeline: <PipelineDiagram />,
    iam: <IAMDiagram />,
    ml: <MLDiagram />,
    security: <SecurityDiagram />,
    network: <NetworkDiagram />,
    storage: <ServerlessDiagram />,
  };

  return (
    <div className="rounded-xl border border-white/5 bg-slate-950/60 p-4 overflow-x-auto">
      {diagrams[type] ?? diagrams['ha']}
      <p className="text-center text-xs text-slate-500 mt-2 font-mono">{description}</p>
    </div>
  );
}

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

function VideoBlock({ block }: { block: ContentBlock }) {
  const [playing, setPlaying] = useState(false);
  const safeId = block.youtubeId && YOUTUBE_ID_RE.test(block.youtubeId) ? block.youtubeId : null;
  const searchQuery = encodeURIComponent(`${block.videoTitle ?? block.title ?? 'AWS'} AWS tutorial`);
  const searchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;

  return (
    <div className="rounded-xl overflow-hidden border border-white/10">
      {/* Player area */}
      <div className="relative aspect-video bg-slate-950">
        {safeId && playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&rel=0&modestbranding=1`}
            title={block.videoTitle ?? block.title ?? 'AWS Training Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center cursor-pointer group"
            onClick={() => safeId ? setPlaying(true) : window.open(searchUrl, '_blank', 'noopener,noreferrer')}
          >
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
            <div className="absolute top-3 left-3 bg-aws-orange/20 border border-aws-orange/30 text-aws-orange text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1">
              <Video className="w-3 h-3" /> AWS Training
            </div>
            {block.videoDuration && (
              <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                {block.videoDuration}
              </div>
            )}
            {!safeId && (
              <div className="absolute bottom-3 left-3 bg-cyber-blue/20 border border-cyber-blue/30 text-cyber-blue text-[10px] font-mono px-2 py-0.5 rounded">
                Buscar en YouTube →
              </div>
            )}
            <div className="w-16 h-16 rounded-full border-2 border-aws-orange/60 bg-aws-orange/10 flex items-center justify-center group-hover:bg-aws-orange/25 group-hover:border-aws-orange group-hover:scale-110 transition-all duration-200">
              <Play className="w-6 h-6 text-aws-orange ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="p-4 bg-slate-950/60">
        <h5 className="text-sm font-bold text-white mb-1">{block.videoTitle ?? block.title}</h5>
        {block.videoDescription && <p className="text-xs text-slate-400 mb-3 leading-relaxed">{block.videoDescription}</p>}
        {block.videoChapters && block.videoChapters.length > 0 && (
          <div className="border-t border-white/5 pt-3 space-y-0.5">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Contenido del Video</p>
            {block.videoChapters.map((ch, i) => (
              <div key={i} className="flex items-center gap-3 py-1 px-1 rounded hover:bg-white/[0.03]">
                <span className="text-[11px] font-mono text-aws-orange w-12 flex-shrink-0">{ch.time}</span>
                <span className="text-[11px] text-slate-400">{ch.label}</span>
              </div>
            ))}
          </div>
        )}
        {!safeId && (
          <a
            href={searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 w-full py-2 rounded-lg border border-cyber-blue/25 bg-cyber-blue/5 text-cyber-blue text-xs font-mono hover:bg-cyber-blue/10 transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-3 h-3" /> Buscar tutorial en YouTube
          </a>
        )}
      </div>
    </div>
  );
}

function QuizBlock({ block }: { block: ContentBlock }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const correct = block.quizCorrectIndex ?? 0;
  const isCorrect = selected === correct;

  return (
    <div className="rounded-xl border border-cyber-blue/20 bg-cyber-blue/[0.04] p-5">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-4 h-4 text-cyber-blue" />
        <p className="text-[10px] font-mono text-cyber-blue uppercase tracking-widest">Mini Quiz — Comprueba tu comprensión</p>
      </div>
      <p className="text-sm text-white font-medium mb-4 leading-relaxed">{block.quizQuestion}</p>
      <div className="space-y-2 mb-4">
        {block.quizOptions?.map((opt, i) => {
          let cls = 'w-full text-left p-3 rounded-lg border text-sm transition-all ';
          if (!revealed) {
            cls += selected === i
              ? 'border-cyber-blue/50 bg-cyber-blue/10 text-white'
              : 'border-white/8 bg-white/[0.02] text-slate-400 hover:bg-white/[0.04] hover:text-slate-200 hover:border-white/15';
          } else {
            if (i === correct) cls += 'border-green-500/40 bg-green-500/10 text-green-300';
            else if (selected === i) cls += 'border-red-500/40 bg-red-500/10 text-red-400';
            else cls += 'border-white/5 bg-transparent text-slate-600';
          }
          return (
            <button key={i} onClick={() => !revealed && setSelected(i)} className={cls} disabled={revealed}>
              <span className="font-mono text-xs mr-2.5 opacity-50">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>
      {!revealed ? (
        <button
          onClick={() => selected !== null && setRevealed(true)}
          disabled={selected === null}
          className="px-5 py-2 rounded-lg bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-blue text-xs font-mono hover:bg-cyber-blue/25 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Verificar Respuesta
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3.5 rounded-lg ${isCorrect ? 'bg-green-500/10 border border-green-500/20' : 'bg-amber-500/10 border border-amber-500/20'}`}
        >
          <p className={`text-xs font-bold mb-1 ${isCorrect ? 'text-green-400' : 'text-amber-400'}`}>
            {isCorrect ? '✓ ¡Correcto!' : '✗ Incorrecto — revisa la explicación'}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">{block.quizExplanation}</p>
        </motion.div>
      )}
    </div>
  );
}

function ContentBlockRenderer({ block }: { block: ContentBlock }) {
  if (block.type === 'diagram' && block.diagram) {
    return (
      <div className="space-y-2">
        {block.title && <h4 className="text-sm font-bold text-aws-orange font-mono">{block.title}</h4>}
        <DiagramRenderer type={block.diagram.type} description={block.diagram.description} />
      </div>
    );
  }

  if (block.type === 'keypoints' && block.points) {
    return (
      <div className="space-y-3">
        {block.title && <h4 className="text-sm font-bold text-white">{block.title}</h4>}
        <ul className="space-y-2">
          {block.points.map((point, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
              <span className="w-5 h-5 rounded flex items-center justify-center bg-aws-orange/10 border border-aws-orange/20 text-aws-orange text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.type === 'comparison' && block.rows) {
    const headers = block.rows[0]?.values.length ?? 2;
    return (
      <div className="space-y-2">
        {block.title && <h4 className="text-sm font-bold text-white">{block.title}</h4>}
        <div className="overflow-x-auto rounded-xl border border-white/5">
          <table className="w-full text-xs font-mono border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="border border-white/5 p-3 text-left text-aws-orange">Característica</th>
                {Array.from({ length: headers }).map((_, i) => (
                  <th key={i} className="border border-white/5 p-3 text-left text-cyber-blue">{block.rows![0].values[i] !== undefined ? block.rows![0].feature === 'Tipo' ? block.rows![0].values[i] : `Opción ${i + 1}` : `Col ${i + 1}`}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-slate-400">
              {block.rows.map((row, ri) => (
                ri === 0 && headers > 1 ? null :
                <tr key={ri} className="hover:bg-white/[0.02]">
                  <td className="border border-white/5 p-3 text-slate-300 font-semibold">{row.feature}</td>
                  {row.values.map((val, vi) => (
                    <td key={vi} className="border border-white/5 p-3">{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (block.type === 'code' && block.code) {
    return (
      <div className="space-y-2">
        {block.title && <h4 className="text-sm font-bold text-white flex items-center gap-2"><Code2 className="w-4 h-4 text-aws-orange" />{block.title}</h4>}
        <div className="rounded-xl border border-white/5 bg-slate-950/80 overflow-x-auto">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-amber-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="text-xs font-mono text-slate-500 ml-2">{block.language ?? 'code'}</span>
          </div>
          <pre className="p-4 text-xs text-slate-300 leading-relaxed overflow-x-auto">
            <code>{block.code}</code>
          </pre>
        </div>
      </div>
    );
  }

  if (block.type === 'text' && block.body) {
    return (
      <div className="space-y-2">
        {block.title && <h4 className="text-sm font-bold text-white">{block.title}</h4>}
        <p className="text-sm text-slate-300 leading-relaxed">{block.body}</p>
      </div>
    );
  }

  if (block.type === 'video') {
    return <VideoBlock block={block} />;
  }

  if (block.type === 'quiz') {
    return <QuizBlock block={block} />;
  }

  return null;
}


export default function CoursePage({ certId }: { certId: string }) {
  const { goBack, navigate } = useNavigation();
  const cert = getCertById(certId);
  const modules = getModulesByCert(certId);

  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(modules[0]?.id ?? null);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());

  if (!cert) return null;

  const selectedModule = modules.find(m => m.id === selectedModuleId);
  const selectedIdx = modules.findIndex(m => m.id === selectedModuleId);
  const isCompleted = selectedModule ? completedModules.has(selectedModule.id) : false;
  const progress = Math.round((completedModules.size / Math.max(modules.length, 1)) * 100);

  function markComplete() {
    if (selectedModule) {
      setCompletedModules(prev => new Set([...prev, selectedModule.id]));
    }
  }

  function goNextModule() {
    if (selectedIdx < modules.length - 1) {
      markComplete();
      setSelectedModuleId(modules[selectedIdx + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      markComplete();
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button onClick={goBack} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Volver
          </button>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl glass-panel border border-white/10">
                {cert.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-mono text-aws-orange">{cert.code}</span>
                  <span className="text-xs font-mono text-slate-500">·</span>
                  <span className="text-xs font-mono text-slate-500">{cert.level}</span>
                </div>
                <h1 className="text-xl font-bold text-white">Curso: {cert.title}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-slate-500 font-mono">PROGRESO</p>
                <p className="text-lg font-bold text-aws-orange">{progress}%</p>
              </div>
              <div className="w-24 bg-white/5 rounded-full h-2">
                <div className="h-2 rounded-full bg-gradient-to-r from-aws-orange to-amber-400 transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar: Module list */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden sticky top-24">
              <div className="px-4 py-3 border-b border-white/5">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">Módulos del Curso</p>
              </div>
              <div className="p-2">
                {modules.map((mod, idx) => {
                  const isActive = mod.id === selectedModuleId;
                  const isDone = completedModules.has(mod.id);
                  return (
                    <button
                      key={mod.id}
                      onClick={() => setSelectedModuleId(mod.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all mb-1 flex items-start gap-3 ${isActive ? 'bg-aws-orange/10 border border-aws-orange/30' : 'hover:bg-white/[0.03] border border-transparent'}`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {isDone
                          ? <CheckCircle className="w-4 h-4 text-green-400" />
                          : <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${isActive ? 'border-aws-orange text-aws-orange' : 'border-slate-600 text-slate-500'}`}>{idx + 1}</div>
                        }
                      </div>
                      <div>
                        <p className={`text-xs font-semibold leading-snug ${isActive ? 'text-aws-orange' : isDone ? 'text-green-400' : 'text-slate-300'}`}>{mod.title}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Clock className="w-2.5 h-2.5 text-slate-500" />
                          <p className="text-[10px] text-slate-500">{mod.duration}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              {/* Study tools CTA */}
              <div className="p-3 border-t border-white/5 space-y-2">
                <button
                  onClick={() => navigate({ type: 'exam', certId })}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-aws-orange/20 to-amber-500/20 border border-aws-orange/30 text-aws-orange hover:border-aws-orange transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5" /> Ir al Simulador
                </button>
                <button
                  onClick={() => navigate({ type: 'flashcards', certId })}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/20 transition-all flex items-center justify-center gap-2"
                >
                  🃏 Flashcards
                </button>
                <button
                  onClick={() => navigate({ type: 'cheatsheet', certId })}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-purple-500/10 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 transition-all flex items-center justify-center gap-2"
                >
                  📋 Cheat Sheet
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {selectedModule && (
                <motion.div
                  key={selectedModule.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Module header */}
                  <div className="glass-panel rounded-2xl p-6 border border-white/10">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-slate-500">MÓDULO {selectedIdx + 1} DE {modules.length}</span>
                          {isCompleted && (
                            <span className="text-[10px] font-mono bg-green-500/10 border border-green-500/20 text-green-400 px-2 py-0.5 rounded flex items-center gap-1">
                              <CheckCircle className="w-2.5 h-2.5" /> Completado
                            </span>
                          )}
                        </div>
                        <h2 className="text-xl font-bold text-white">{selectedModule.title}</h2>
                        <p className="text-slate-400 text-sm mt-1">{selectedModule.description}</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 flex-shrink-0">
                        <Clock className="w-3.5 h-3.5" /> {selectedModule.duration}
                      </div>
                    </div>

                    {/* Topics */}
                    <div className="flex flex-wrap gap-1.5">
                      {selectedModule.topics.map((t, i) => (
                        <span key={i} className="text-xs font-mono px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-slate-400">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Content blocks */}
                  {[...selectedModule.content, ...(moduleContent[selectedModule.id] ?? [])].map((block, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4"
                    >
                      <ContentBlockRenderer block={block} />
                    </motion.div>
                  ))}

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => selectedIdx > 0 && setSelectedModuleId(modules[selectedIdx - 1].id)}
                      disabled={selectedIdx === 0}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all text-sm disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-4 h-4" /> Anterior
                    </button>

                    {selectedIdx < modules.length - 1 ? (
                      <button
                        onClick={goNextModule}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-aws-orange to-amber-500 text-white font-bold text-sm shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-all"
                      >
                        Siguiente Módulo <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => { markComplete(); navigate({ type: 'exam', certId }); }}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm shadow-lg shadow-green-500/25 hover:scale-[1.02] transition-all"
                      >
                        <Play className="w-4 h-4" /> Ir al Examen →
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
