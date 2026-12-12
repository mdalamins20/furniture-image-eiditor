export type WhatsNewTag = 'feature' | 'performance' | 'fix' | 'ui';

export interface WhatsNewItem {
  tag: WhatsNewTag;
  title: string;
  description: string;
}

export interface ReleaseNotes {
  /** Bump this on every release so the popup appears once for returning users */
  version: string;
  /** Short unique release ID */
  releaseId: string;
  /** Display date in Bengali */
  dateBn: string;
  /** Main popup headline in Bengali */
  headline: string;
  /** Short subtitle in Bengali */
  subtitle: string;
  /** Curated Bengali update highlights */
  highlights: WhatsNewItem[];
}

/**
 * Curated Release Notes (automatically updated before every push/deploy)
 * Combined with build-time Git commit hash (__APP_BUILD_INFO__) so every new Vercel live deploy
 * automatically shows What's New ONCE on first visit until dismissed with the Cross (X) button.
 */
export const LATEST_RELEASE: ReleaseNotes = {
  version: '2.5',
  releaseId: '2026-12-12-v2.5',
  dateBn: 'নতুন লাইভ আপডেট',
  headline: 'স্টুডিওতে নতুন আপডেট যুক্ত হয়েছে!',
  subtitle: 'আপনার কাজকে আরও দ্রুত, স্মুথ ও প্রফেশনাল করতে নতুন ফিচার ও বড় পারফরম্যান্স আপগ্রেড আনা হয়েছে।',
  highlights: [
    {
      tag: 'feature',
      title: 'বুস্ট অ্যাডে ফোন নম্বর অদলবদল (Alternate)',
      description: 'এক ক্লিকেই সব ছবিতে ফোন নম্বর ক্রমান্বয়ে উপরে-নিচে অদলবদল হবে, যাতে প্রতিটি ছবিতে একই নম্বর উপরে না থাকে।'
    },
    {
      tag: 'ui',
      title: '২২টি অফলাইন বাংলা ও ইংরেজি প্রিমিয়াম ফন্ট',
      description: 'আগের সব Google Font ও নতুন ৮টি Regular ফন্ট এখন লোকাল ফাইল হিসেবে যুক্ত—যেকোনো কম্পিউটারে ১০০% কাজ করবে।'
    },
    {
      tag: 'performance',
      title: 'সুপার-ফাস্ট লোডিং ও ৬ গুণ দ্রুত আপলোড',
      description: 'অ্যাপ লোডিং ৩৫ গুণ হালকা করা হয়েছে এবং বুস্ট অ্যাডে ৬-ওয়ার্কার প্যারালাল আপলোড ও ১,০০০ ছবির স্মুথ গ্যালারি যুক্ত হয়েছে।'
    },
    {
      tag: 'fix',
      title: 'গুরুত্বপূর্ণ বাগ ফিক্স ও মেমোরি অপ্টিমাইজেশন',
      description: 'আপলোড স্কিপ ক্র্যাশ, ডুপ্লিকেট মডেল ফাইল ওভাররাইট, র‍্যাম লিক এবং অ্যারো-কি ন্যাভিগেশন বাগ স্থায়ীভাবে সমাধান করা হয়েছে।'
    }
  ]
};

const STORAGE_KEY = 'furniture_studio_whats_new_seen_id_v1';

/**
 * Computes the unique live deployment fingerprint.
 * Changes automatically whenever either LATEST_RELEASE.releaseId OR the deployed Git commit hash changes!
 */
export function getActiveReleaseKey(): string {
  const buildInfo = typeof __APP_BUILD_INFO__ !== 'undefined' ? __APP_BUILD_INFO__ : null;
  const hash = buildInfo?.commitHash && buildInfo.commitHash !== 'local' ? buildInfo.commitHash : '';
  return hash ? `${LATEST_RELEASE.releaseId}:${hash}` : LATEST_RELEASE.releaseId;
}

export function getBuildCommitHash(): string {
  const buildInfo = typeof __APP_BUILD_INFO__ !== 'undefined' ? __APP_BUILD_INFO__ : null;
  return buildInfo?.commitHash && buildInfo.commitHash !== 'local' ? buildInfo.commitHash : '';
}

/**
 * Checks if the user has NOT yet seen/dismissed the current live update.
 */
export function shouldShowWhatsNew(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const seenKey = localStorage.getItem(STORAGE_KEY);
    return seenKey !== getActiveReleaseKey();
  } catch {
    return false;
  }
}

/**
 * Marks the current live update as seen so the popup won't appear again until the next deploy.
 */
export function markWhatsNewSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, getActiveReleaseKey());
  } catch {
    // Ignore storage quota errors
  }
}
