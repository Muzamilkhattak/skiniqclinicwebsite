'use client';

import React, { useState, useEffect } from 'react';

const WORDS = [
  'Aesthetic Skin.',
  'Hair Restoration.',
  'Digital Dental.',
  'Physiotherapy.',
];

export default function TypewriterHero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = WORDS[wordIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && text === currentWord) {
      const pause = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pause);
    }

    if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % WORDS.length);
      return;
    }

    const timer = setTimeout(() => {
      setText((prev) =>
        isDeleting ? currentWord.substring(0, prev.length - 1) : currentWord.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <span className="typewriter-wrap">
      <span className="gold-text">{text}</span>
      <span className="typewriter-cursor">|</span>
    </span>
  );
}
