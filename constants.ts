import { ModelMetrics, DatasetItem } from './types';

// Mocking the result of a "trained" model evaluation
export const MOCK_MODEL_METRICS: ModelMetrics = {
  accuracy: 0.945,
  precision: 0.92,
  recall: 0.96,
  f1Score: 0.94,
  confusionMatrix: {
    tp: 480, // True Positive (Phishing correctly identified)
    tn: 465, // True Negative (Legit correctly identified)
    fp: 35,  // False Positive (Legit flagged as phishing)
    fn: 20   // False Negative (Phishing missed)
  }
};

export const FEATURE_IMPORTANCE_DATA = [
  { name: 'URL Length', value: 0.35 },
  { name: 'Special Chars', value: 0.25 },
  { name: 'HTTPS Status', value: 0.15 },
  { name: 'Subdomain Count', value: 0.15 },
  { name: 'IP Presence', value: 0.10 },
];

export const MOCK_DATASET: DatasetItem[] = [
  { id: 1, url: 'http://secure-login-apple.id.com', label: 'Phishing', features: { urlLength: 32, hasHTTPS: false, specialCharCount: 2, subdomainCount: 3, hasSuspiciousKeywords: true, hasIPAddress: false } },
  { id: 2, url: 'https://www.google.com', label: 'Legitimate', features: { urlLength: 22, hasHTTPS: true, specialCharCount: 0, subdomainCount: 2, hasSuspiciousKeywords: false, hasIPAddress: false } },
  { id: 3, url: 'http://192.168.1.1/admin', label: 'Phishing', features: { urlLength: 25, hasHTTPS: false, specialCharCount: 1, subdomainCount: 0, hasSuspiciousKeywords: false, hasIPAddress: true } },
  { id: 4, url: 'https://amazon.com', label: 'Legitimate', features: { urlLength: 18, hasHTTPS: true, specialCharCount: 0, subdomainCount: 1, hasSuspiciousKeywords: false, hasIPAddress: false } },
  { id: 5, url: 'http://paypal-verify-account.update.net', label: 'Phishing', features: { urlLength: 42, hasHTTPS: false, specialCharCount: 3, subdomainCount: 3, hasSuspiciousKeywords: true, hasIPAddress: false } },
];
