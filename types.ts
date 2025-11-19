// Fix: Import React to resolve namespace error
import React from 'react';

export enum ChatRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: ChatRole;
  text: string;
  timestamp: number;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}