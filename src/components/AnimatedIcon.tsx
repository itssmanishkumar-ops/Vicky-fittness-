import React from 'react';
import { motion } from 'motion/react';

interface AnimatedIconProps {
  name: string;
  className?: string;
  size?: number;
  key?: React.Key;
}

export default function AnimatedIcon({ name, className = '', size = 24 }: AnimatedIconProps) {
  // Normalize names for flexibility (lucide & material compatibility)
  const norm = name.toLowerCase().trim().replace(/_/g, '').replace(/[-]/g, '');

  switch (norm) {
    case 'fitnesscenter':
    case 'exercise':
    case 'dumbbell':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          whileHover={{ scale: 1.15, rotate: 15 }}
        >
          {/* Barbell shaft */}
          <path d="M6 12h12" />
          {/* Left plates */}
          <rect x="4" y="6" width="2" height="12" rx="1" fill="currentColor" fillOpacity="0.3" />
          <rect x="2" y="8" width="2" height="8" rx="0.5" fill="currentColor" fillOpacity="0.5" />
          {/* Right plates */}
          <rect x="18" y="6" width="2" height="12" rx="1" fill="currentColor" fillOpacity="0.3" />
          <rect x="20" y="8" width="2" height="8" rx="0.5" fill="currentColor" fillOpacity="0.5" />
          {/* Inner collars */}
          <circle cx="6" cy="12" r="1.2" fill="currentColor" />
          <circle cx="18" cy="12" r="1.2" fill="currentColor" />
        </motion.svg>
      );

    case 'sportsgymnastics':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          whileHover={{ scale: 1.15 }}
        >
          {/* Head */}
          <motion.circle
            cx="12"
            cy="5"
            r="2"
            animate={{ y: [0, -1, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          />
          {/* Active bending joints limb path */}
          <motion.path
            d="M12 7v5M6 10h12M9 19l3-7 3 7"
            animate={{
              d: [
                "M12 7v5M6 10h12M9 19l3-7 3 7",
                "M12 7v4.5M5 11h14M8 19l4-7.5 4 7",
                "M12 7v5M6 10h12M9 19l3-7 3 7"
              ]
            }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          />
        </motion.svg>
      );

    case 'assignmentind':
    case 'person':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ scale: 1.15 }}
        >
          <motion.circle
            cx="12"
            cy="8"
            r="4"
            animate={{ y: [0, -1.2, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          />
          <motion.path
            d="M6 21v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1"
            animate={{ y: [0, 0.4, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          />
        </motion.svg>
      );

    case 'nutrition':
    case 'restaurant':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          whileHover={{ rotate: [-8, 8, -8, 0] }}
          transition={{ duration: 0.55 }}
        >
          {/* Apple/Fruit segment */}
          <motion.path
            d="M12 5c-3.5 0-6 2.5-6 6s2.5 7 6 7 6-3.5 6-7-2.5-6-6-6z"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          />
          {/* Stem & leaf */}
          <path d="M12 5c0-1.8 1-3 2-3" strokeWidth="1.8" />
          <path d="M14 2.5c2 0 3 1.5 3 1.5" strokeWidth="1.5" />
          {/* Glowing central pulse dot */}
          <motion.circle
            cx="12"
            cy="11"
            r="1.5"
            fill="currentColor"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
        </motion.svg>
      );

    case 'schedule':
    case 'clock':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ scale: 1.15 }}
        >
          <circle cx="12" cy="12" r="10" />
          {/* Hour hand */}
          <motion.line
            x1="12"
            y1="12"
            x2="12"
            y2="7"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
            style={{ transformOrigin: '12px 12px' }}
          />
          {/* Minute hand */}
          <motion.line
            x1="12"
            y1="12"
            x2="16"
            y2="12"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 120, ease: "linear" }}
            style={{ transformOrigin: '12px 12px' }}
          />
        </motion.svg>
      );

    case 'groups':
    case 'users':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ scale: 1.1 }}
        >
          {/* Base leader group silhouette */}
          <motion.path
            d="M17 21v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 5 19.5V21"
            animate={{ y: [0, -0.5, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          />
          <motion.circle
            cx="11"
            cy="7.5"
            r="3.5"
            animate={{ y: [0, -1, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          />
          {/* Secondary partner */}
          <path d="M23 21v-1.5a3.5 3.5 0 0 0-2.8-3.4" opacity="0.65" />
          <circle cx="18" cy="8" r="2.5" opacity="0.65" />
        </motion.svg>
      );

    case 'modefan':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`${className} text-primary-fixed`}
          whileHover={{ scale: 1.25 }}
        >
          <circle cx="12" cy="12" r="10" strokeDasharray="3 3" opacity="0.4" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <motion.g
            animate={{ rotate: 360 }}
            whileHover={{ scale: 1.1 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            style={{ transformOrigin: '12px 12px' }}
          >
            {/* Smooth three-blade design */}
            <path d="M12 12c1.5-2.5 4-2.5 4 0s-2.5 2.5-4 0z" fill="currentColor" fillOpacity="0.75" />
            <path d="M12 12c-2.5-1.5-2.5-4 0-4s1.5 4 0 4z" fill="currentColor" fillOpacity="0.75" />
            <path d="M12 12c1 2.5 2.5 4 0 4s-2.5-1-0-4z" fill="currentColor" fillOpacity="0.75" />
          </motion.g>
        </motion.svg>
      );

    case 'sprint':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          whileHover={{ scale: 1.15 }}
        >
          {/* Dynamic speed stripes */}
          <motion.path
            d="M2 17h5M4 13h3M1 21h8"
            animate={{ x: [0, -2, 2, 0] }}
            transition={{ repeat: Infinity, duration: 1.1 }}
          />
          {/* Spline-based sprinting silhouette */}
          <path d="M18 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
          <motion.path
            d="M13 8h4l2.5 3.5h-4l-3.5 4.5"
            animate={{
              d: [
                "M13 8h4l2.5 3.5h-4l-3.5 4.5",
                "M12 9h4.5l2 3h-3.5l-4 4.5",
                "M13 8h4l2.5 3.5h-4l-3.5 4.5"
              ]
            }}
            transition={{ repeat: Infinity, duration: 0.65 }}
          />
        </motion.svg>
      );

    case 'selfimprovement':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={`${className} text-primary-fixed`}
          whileHover={{ scale: 1.15 }}
        >
          {/* Breath rings */}
          <motion.circle
            cx="12"
            cy="12"
            r="4.5"
            animate={{ scale: [1, 1.3, 1], opacity: [0.45, 0.9, 0.45] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          />
          {/* Lotus pedals outline geometry */}
          <motion.path
            d="M12 4c2.5 4 4.5 5 8 8-3.5 3-5.5 4-8 8-2.5-4-4.5-5-8-8 3.5-3 5.5-4 8-8z"
            animate={{ scale: [0.96, 1.04, 0.96] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          />
        </motion.svg>
      );

    case 'militarytech':
    case 'workspacepremium':
    case 'awardstar':
    case 'award':
    case 'star':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          whileHover={{ rotate: 15, scale: 1.15 }}
        >
          {/* Down-ribbon */}
          <path d="M8.2 13.8L7 23l5-3 5 3-1.2-9.2" fill="currentColor" fillOpacity="0.2" />
          {/* Main circle */}
          <circle cx="12" cy="8" r="5.5" />
          {/* Five point tiny star drawing inside */}
          <motion.polygon
            points="12 4.8 13.3 7.8 16.5 8.2 14.1 10.3 14.7 13.5 12 11.9 9.3 13.5 9.9 10.3 7.5 8.2 10.7 7.8"
            fill="currentColor"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          />
        </motion.svg>
      );

    case 'monitoring':
    case 'analytics':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          whileHover={{ scale: 1.15 }}
        >
          <rect x="3" y="3" width="18" height="18" rx="2.5" opacity="0.2" />
          {/* Dynamic rising slope line */}
          <motion.path
            d="M6 17l4-4 4 3 6-7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.5 }}
          />
          {/* Pulsing indicator circle */}
          <motion.circle
            cx="20"
            cy="9"
            r="1.8"
            fill="currentColor"
            animate={{ scale: [1, 1.6, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          />
        </motion.svg>
      );

    case 'science':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${className} text-primary-fixed`}
          whileHover={{ rotate: [-4, 4, -4, 0], scale: 1.15 }}
          transition={{ duration: 0.5 }}
        >
          {/* Scientific container flask */}
          <path d="M6 3h12M12 3v5M8 8h8M6 21h12M6 21a2 2 0 0 1-2-2v-5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5a2 2 0 0 1-2 2H6z" />
          {/* Bubble 1 */}
          <motion.circle
            cx="9"
            cy="18"
            r="1"
            fill="currentColor"
            animate={{ y: [0, -8], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, delay: 0.2 }}
          />
          {/* Bubble 2 */}
          <motion.circle
            cx="12"
            cy="17"
            r="1.3"
            fill="currentColor"
            animate={{ y: [0, -10], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.7 }}
          />
          {/* Bubble 3 */}
          <motion.circle
            cx="15"
            cy="18"
            r="1"
            fill="currentColor"
            animate={{ y: [0, -7], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, delay: 0.4 }}
          />
        </motion.svg>
      );

    case 'diamond':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={`${className} text-primary-fixed`}
          whileHover={{ scale: 1.15, rotate: 180 }}
          transition={{ duration: 0.8 }}
        >
          {/* Faceted gemstone outline drawing */}
          <motion.path
            d="M6 3h12l4 6-10 12L2 9z"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
          />
          <path d="M11 3 L7 9 L12 21 L17 9 L13 3" opacity="0.35" />
          <path d="M2 9 h20" opacity="0.35" />
        </motion.svg>
      );

    case 'verifieduser':
    case 'shieldcheck':
    case 'shieldalert':
    case 'shield':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ scale: 1.15 }}
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          {/* Draw inside checkmark dynamically */}
          <motion.path
            d="M9 11l2 2 4-4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 3 }}
          />
        </motion.svg>
      );

    case 'healthandsafety':
    case 'heartpulse':
    case 'heart':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ scale: 1.2 }}
        >
          {/* High frequency heartbeat pulse line */}
          <motion.path
            d="M22 12h-4l-3 8L9 4l-3 8H2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.8 }}
          />
        </motion.svg>
      );

    case 'locationon':
    case 'mappin':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Floating bounce pin */}
          <motion.path
            d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
          {/* Growing / shrinking inner core */}
          <motion.circle
            cx="12"
            cy="10"
            r="3"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </motion.svg>
      );

    case 'phone':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Classical phone ring tilt */}
          <motion.path
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
            animate={{ rotate: [0, -12, 12, -12, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, repeatDelay: 1.2 }}
          />
        </motion.svg>
      );

    case 'messagesquare':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          {/* Successional drawing chat lines */}
          <motion.path
            d="M8 10h8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 0.7, repeat: Infinity, repeatDelay: 2.8 }}
          />
          <motion.path
            d="M8 14h5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
          />
        </motion.svg>
      );

    case 'sparkles':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {/* Glinting star rays */}
          <motion.path
            d="M12 3v1m0 16v1M4 12H3m18 0h-1m-2.8-6.2l-.7.7M6.5 17.5l-.7.7M17.5 17.5l.7.7M6.5 6.5l-.7-.7"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          />
          {/* Center core polygon */}
          <motion.polygon
            points="12 8 13.5 11 16.5 11.5 14 13.5 14.5 16.5 12 15 9.5 16.5 10 13.5 7.5 11.5 10.5 11"
            fill="currentColor"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </motion.svg>
      );

    case 'helpcircle':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ scale: 1.15 }}
        >
          <circle cx="12" cy="12" r="10" />
          <motion.path
            d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
            animate={{ y: [0, -0.6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
          <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
        </motion.svg>
      );

    case 'alertcircle':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2.5" />
          <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="3" />
        </motion.svg>
      );

    case 'check':
    case 'checkcircle2':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <motion.path
            d="M20 6L9 17l-5-5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          />
        </motion.svg>
      );

    case 'x':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <motion.line
            x1="18" y1="6" x2="6" y2="18"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          <motion.line
            x1="6" y1="6" x2="18" y2="18"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          />
        </motion.svg>
      );

    case 'keyboarddoublearrowdown':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        >
          <path d="M7 13l5 5 5-5" />
          <path d="M7 6l5 5 5-5" opacity="0.6" />
        </motion.svg>
      );

    case 'expandmore':
    case 'chevron':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      );

    case 'arrowright':
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </motion.svg>
      );

    default:
      // Fallback simple rotating gear/circle loader icon if some exotic name matches
      return (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        >
          <circle cx="12" cy="12" r="8" strokeDasharray="4 4" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </motion.svg>
      );
  }
}
