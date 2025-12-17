import { URLFeatures, PredictionResult } from '../types';

/**
 * Extracts features from a URL string for analysis.
 * This mimics the feature extraction step in a Python ML pipeline.
 */
export const extractFeatures = (url: string): URLFeatures => {
  let cleanUrl = url.trim();
  
  // Basic URL Validation/Normalization
  if (!cleanUrl.startsWith('http')) {
    cleanUrl = 'http://' + cleanUrl;
  }

  let hostname = '';
  try {
    const urlObj = new URL(cleanUrl);
    hostname = urlObj.hostname;
  } catch (e) {
    hostname = cleanUrl;
  }

  const urlLength = cleanUrl.length;
  const hasHTTPS = cleanUrl.toLowerCase().startsWith('https');
  const specialCharCount = (cleanUrl.match(/[@_!#$%^&*()<>?\/|}{~:]/g) || []).length;
  
  // Subdomain count: usually split by dots, minus 2 (example.com)
  const parts = hostname.split('.');
  const subdomainCount = Math.max(0, parts.length - 2);

  const suspiciousKeywords = ['login', 'verify', 'update', 'secure', 'account', 'banking', 'signin'];
  const hasSuspiciousKeywords = suspiciousKeywords.some(keyword => cleanUrl.toLowerCase().includes(keyword));

  const hasIPAddress = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) || (hostname.startsWith('[') && hostname.endsWith(']'));

  return {
    urlLength,
    hasHTTPS,
    specialCharCount,
    subdomainCount,
    hasSuspiciousKeywords,
    hasIPAddress
  };
};

/**
 * Simulates a Logistic Regression / Random Forest inference.
 * We use a heuristic weighting system for this frontend demo.
 */
export const predictPhishing = (features: URLFeatures): PredictionResult => {
  let riskScore = 0;

  // Weightings (Simulating model coefficients)
  if (!features.hasHTTPS) riskScore += 0.25;
  if (features.urlLength > 54) riskScore += 0.20; // Long URLs are suspicious
  if (features.urlLength > 75) riskScore += 0.10;
  if (features.specialCharCount > 5) riskScore += 0.15;
  if (features.subdomainCount > 2) riskScore += 0.15;
  if (features.hasSuspiciousKeywords) riskScore += 0.20;
  if (features.hasIPAddress) riskScore += 0.30;

  // Normalize to 0-1
  const probability = Math.min(Math.max(riskScore, 0), 0.99);

  let label: 'Legitimate' | 'Phishing' = 'Legitimate';
  let riskLevel: PredictionResult['riskLevel'] = 'Safe';

  if (probability > 0.5) {
    label = 'Phishing';
  }

  if (probability < 0.2) riskLevel = 'Safe';
  else if (probability < 0.4) riskLevel = 'Low';
  else if (probability < 0.6) riskLevel = 'Moderate';
  else if (probability < 0.8) riskLevel = 'High';
  else riskLevel = 'Critical';

  return {
    score: probability,
    label,
    riskLevel,
    features
  };
};