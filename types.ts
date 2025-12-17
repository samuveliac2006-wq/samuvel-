export interface URLFeatures {
  urlLength: number;
  hasHTTPS: boolean;
  specialCharCount: number;
  subdomainCount: number;
  hasSuspiciousKeywords: boolean;
  hasIPAddress: boolean;
  domainAgeMonths?: number; // Mocked for client-side demo
}

export interface PredictionResult {
  score: number; // 0 to 1 (probability of phishing)
  label: 'Legitimate' | 'Phishing';
  riskLevel: 'Safe' | 'Low' | 'Moderate' | 'High' | 'Critical';
  features: URLFeatures;
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  confusionMatrix: {
    tp: number;
    tn: number;
    fp: number;
    fn: number;
  };
}

export interface DatasetItem {
  id: number;
  url: string;
  label: 'Phishing' | 'Legitimate';
  features: URLFeatures;
}