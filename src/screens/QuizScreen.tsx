import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import DeviceFrame from '../components/DeviceFrame';
import ProgressBar from '../components/ProgressBar';
import PrimaryButton from '../components/PrimaryButton';
import { tokens } from '../core/tokens';
import { FOOTER_TEXT, QUIZ_SAMPLE, QUIZ_QUESTIONS_TOTAL, QUIZ_TIME_LIMIT } from '../core/constants';
import type { NavProps } from '../core/types';

const CURRENT_Q = 3;

export default function QuizScreen({ onNavigate }: NavProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME_LIMIT);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isWarning = timeLeft <= 10;

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          onNavigate('QuizTimeout');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleNext = () => {
    if (selected === QUIZ_SAMPLE.correct) {
      onNavigate('QuizCorrect');
    } else {
      onNavigate('QuizIncorrect');
    }
  };

  return (
    <DeviceFrame scrollable={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headRow}>
          <View>
            <Text style={styles.stage}>Qualification Quiz</Text>
            <Text style={styles.qNum}>
              Question {CURRENT_Q} of {QUIZ_QUESTIONS_TOTAL} · 100% pass required
            </Text>
          </View>
          <View style={[styles.timerBox, isWarning && styles.timerWarn]}>
            <Text style={styles.timerEmoji}>⏱</Text>
            <Text style={[styles.timerVal, isWarning && styles.timerValWarn]}>
              {timeLeft}
            </Text>
            <Text style={styles.timerUnit}>sec</Text>
          </View>
        </View>
        <ProgressBar
          progress={CURRENT_Q / QUIZ_QUESTIONS_TOTAL}
          color={tokens.colors.purple}
          style={{ marginBottom: 4 }}
        />
        <ProgressBar
          progress={timeLeft / QUIZ_TIME_LIMIT}
          color={isWarning ? tokens.colors.red : tokens.colors.green}
          height={4}
        />
        {isWarning && (
          <View style={styles.warnAlert}>
            <Text style={styles.warnText}>⚠ Time is running out — answer now!</Text>
          </View>
        )}
      </View>

      {/* Main */}
      <View style={styles.main}>
        <View style={styles.meta}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeBadgeText}>{QUIZ_SAMPLE.type}</Text>
          </View>
          <Text style={styles.monitored}>👁 Session monitored</Text>
        </View>

        <Text style={styles.qText}>{QUIZ_SAMPLE.text}</Text>

        <View>
          {QUIZ_SAMPLE.options.map((opt) => (
            <TouchableOpacity
              key={opt.letter}
              style={[styles.opt, selected === opt.letter && styles.optSelected]}
              onPress={() => setSelected(opt.letter)}
              activeOpacity={0.8}
            >
              <View style={[styles.optLetter, selected === opt.letter && styles.optLetterSelected]}>
                <Text style={[styles.optLetterText, selected === opt.letter && styles.optLetterTextSelected]}>
                  {opt.letter}
                </Text>
              </View>
              <Text style={styles.optText}>{opt.text}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {!selected && <Text style={styles.hint}>Select an answer to continue</Text>}

        <PrimaryButton
          label="Next Question →"
          onPress={handleNext}
          disabled={!selected}
          style={{ marginTop: 8 }}
        />

        <Text style={styles.antiCheat}>
          🛡 Anti-cheat monitoring active · Do not navigate away
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>{FOOTER_TEXT}</Text>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'rgba(35,47,62,0.98)',
    padding: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    flexShrink: 0,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  stage: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.dark,
  },
  qNum: {
    fontSize: tokens.fontSize.md,
    color: tokens.colors.mutedLight,
  },
  timerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    backgroundColor: '#4e4e4e',
    borderRadius: 12,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  timerWarn: {
    borderColor: 'rgba(248,113,113,0.4)',
    backgroundColor: 'rgba(248,113,113,0.1)',
  },
  timerEmoji: {
    fontSize: 14,
  },
  timerVal: {
    fontSize: 20,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.white,
  },
  timerValWarn: {
    color: tokens.colors.red,
  },
  timerUnit: {
    fontSize: tokens.fontSize.md,
    color: 'rgba(255,255,255,0.4)',
  },
  warnAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(248,113,113,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(248,113,113,0.3)',
    borderRadius: 8,
    padding: 7,
    paddingHorizontal: 12,
    marginTop: 6,
  },
  warnText: {
    fontSize: tokens.fontSize.md,
    fontWeight: tokens.fontWeight.bold,
    color: tokens.colors.red,
  },
  main: {
    flex: 1,
    padding: 18,
    paddingHorizontal: 16,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  typeBadge: {
    backgroundColor: 'rgba(124,58,237,0.25)',
    borderRadius: 99,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  typeBadgeText: {
    color: tokens.colors.purpleLight,
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  monitored: {
    fontSize: tokens.fontSize.md,
    color: 'rgba(255,255,255,0.35)',
  },
  qText: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.bold,
    lineHeight: 24,
    color: 'rgba(78,78,78,1)',
    marginBottom: 18,
  },
  opt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#4e4e4e',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 13,
    minHeight: 52,
    marginBottom: 10,
  },
  optSelected: {
    borderColor: tokens.colors.primary,
    backgroundColor: 'rgba(169,4,172,0.1)',
  },
  optLetter: {
    width: 32,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  optLetterSelected: {
    backgroundColor: tokens.colors.primary,
  },
  optLetterText: {
    fontSize: tokens.fontSize.body,
    fontWeight: tokens.fontWeight.black,
    color: 'rgba(255,255,255,0.5)',
  },
  optLetterTextSelected: {
    color: '#000',
  },
  optText: {
    fontSize: tokens.fontSize.body,
    fontWeight: tokens.fontWeight.medium,
    color: 'rgba(255,255,255,0.85)',
  },
  hint: {
    textAlign: 'center',
    fontSize: tokens.fontSize.base,
    color: 'rgba(255,255,255,0.35)',
    marginVertical: 8,
  },
  antiCheat: {
    textAlign: 'center',
    fontSize: tokens.fontSize.md,
    color: 'rgba(255,255,255,0.3)',
    marginTop: 8,
  },
  footer: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    padding: 10,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.bold,
    letterSpacing: 0.4,
  },
});
