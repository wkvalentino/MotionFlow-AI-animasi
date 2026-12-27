import React from 'react';
import { getRemotionEnvironment, staticFile } from 'remotion';

type LogoProps = {
  size?: number;
};

function resolveLogoSrc(src: string): string {
  const clean = src.replace(/^\/+/, '');
  const env = getRemotionEnvironment();
  if ((env.isRendering || env.isStudio) && !clean.startsWith('public/')) {
    return staticFile(clean);
  }
  return src;
}

/* Perplexity AI: exact official geometric mark & brand palette */
export const PerplexityLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#13343B',
      border: '2px solid #20808D',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* Google NotebookLM: exact official vector mark */
export const NotebookLmLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#FFFFFF',
      border: '2px solid #E2E8F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 24 24" fill="none">
      <path
        d="M11.999 3.201C5.372 3.201 0 8.528 0 15.101V20.8h2.212v-.568c0-2.666 2.178-4.827 4.866-4.827 2.688 0 4.866 2.16 4.866 4.827v.568h2.212v-.568c0-3.877-3.17-7.019-7.078-7.019A7.075 7.075 0 0 0 2.992 14.5a7.355 7.355 0 0 1 6.568-4.016c4.057 0 7.347 3.264 7.347 7.287V20.8h2.212V17.77c0-5.235-4.28-9.481-9.56-9.481a9.563 9.563 0 0 0-6.217 2.28A9.795 9.795 0 0 1 12 5.393c5.406 0 9.788 4.346 9.788 9.707V20.8H24V15.1c-.001-6.573-5.373-11.9-12.001-11.9Z"
        fill="#0F172A"
      />
    </svg>
  </div>
);

/* ChatGPT / OpenAI: 6-petal hexagonal interlocking knot blossom */
export const ChatGptLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#10A37F',
      border: '2px solid #6EE7B7',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 24 24" fill="none">
      <path
        d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.52 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.78.78 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.67zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08L8.7 5.46a.8.8 0 0 0-.39.68v6.72zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* Claude / Anthropic: exact official radial starburst mark */
export const ClaudeLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#D97757',
      border: '2px solid #FDBA74',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 24 24" fill="none">
      <path
        d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* Cursor IDE: exact official isometric cube cursor mark */
export const CursorLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#0A0A0A',
      border: '2px solid #3F3F46',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 24 24" fill="none">
      <path
        d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* PRD.md Markdown file mark */
export const PrdDocLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#064E3B',
      border: '2px solid #34D399',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.64} height={size * 0.64} viewBox="0 0 24 24" fill="none">
      <path
        d="M6 3H14L19 8V20C19 20.55 18.55 21 18 21H6C5.45 21 5 20.55 5 20V4C5 3.45 5.45 3 6 3Z"
        stroke="#34D399"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 3V8H19" stroke="#34D399" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8.5 13.5L10.5 15.5L15.5 10.5" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

/* Elicit AI: exact official double-stacked rounded book/E mark from elicit.com */
export const ElicitLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      background: 'linear-gradient(180deg, #064E59 0%, #083E45 100%)',
      border: '2px solid #0E7490',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.66} height={size * 0.66} viewBox="-0.42 0 18 18" fill="none">
      <path
        d="M 10.525 11.854 C 10.124 12.081 9.633 12.081 9.232 11.854 C 8.826 11.627 8.585 11.203 8.585 10.734 C 8.585 10.279 8.826 9.84 9.232 9.613 L 17.156 5.011 L 8.556 0 L 1.323 4.209 C 0.511 4.678 0 5.571 0 6.525 C 0 7.479 0.481 8.326 1.293 8.811 C 0.496 9.295 0 10.158 0 11.097 C 0 12.066 0.496 12.929 1.323 13.413 C 1.353 13.428 8.555 17.637 8.555 17.637 C 8.976 17.879 9.427 18 9.879 18 C 10.33 18 10.796 17.879 11.202 17.637 L 17.156 14.17 L 15.788 13.383 L 10.525 16.441 C 10.124 16.668 9.633 16.668 9.232 16.441 C 8.826 16.214 8.585 15.79 8.585 15.321 C 8.585 14.866 8.826 14.427 9.232 14.2 L 11.202 13.05 L 17.156 9.583 L 15.788 8.796 Z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* Consensus AI: exact official dual-tone speech-bubble C mark from consensus.app */
export const ConsensusLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#FFFFFF',
      border: '2px solid #E2E8F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.72} height={size * 0.72} viewBox="-11.3 0 200 200" fill="none">
      <path
        d="M170.719 29.3093C152.618 11.201 127.609 0 99.9868 0C58.2252 0 22.4359 25.6051 7.47217 61.9689C11.979 59.6271 17.0159 58.1542 22.4358 58.0805C34.7412 57.9038 45.4928 64.4136 51.524 74.171C60.7806 56.8434 78.9698 45.002 99.9868 45.002C115.179 45.002 128.942 51.1436 138.898 61.0924C143.044 65.2237 148.766 67.7641 155.085 67.6758C167.508 67.499 177.435 57.2925 177.258 44.8694C177.17 38.794 174.688 33.3006 170.719 29.3093Z"
        fill="#3BCDAA"
      />
      <path
        d="M177.29 154.468C177.113 142.045 166.899 132.118 154.484 132.295C148.386 132.383 142.892 134.887 138.894 138.878C128.938 148.842 115.181 154.998 99.9893 154.998C69.6125 154.998 44.9871 130.373 44.9871 99.9962C44.9871 98.0963 45.0829 96.2182 45.2743 94.3698C45.3848 93.4198 45.4215 92.4627 45.4141 91.4833C45.2374 79.0601 35.0309 69.1404 22.6077 69.3098C11.0903 69.4718 1.70136 78.2868 0.545203 89.4728C0.184364 92.9266 0 96.4391 0 99.9886C0 118.126 4.90455 135.086 13.3438 149.755L4.78682 183.74C4.55853 184.624 4.41145 185.537 4.43354 186.494C4.58818 192.017 9.19069 196.362 14.7137 196.208C15.5753 196.186 16.3927 196.016 17.1881 195.788L50.0315 186.524C64.7449 195.044 81.7852 200 100.011 200C127.627 200 152.628 188.807 170.729 170.706C174.882 166.56 177.408 160.787 177.32 154.461L177.29 154.468Z"
        fill="#068EF1"
      />
    </svg>
  </div>
);

/* VS Code: exact official multicolor vector icon */
export const VsCodeLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#0E1726',
      border: '2px solid #007ACC',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/vscode.svg')}
      alt="VS Code"
      style={{ width: size * 0.68, height: size * 0.68, objectFit: 'contain' }}
    />
  </div>
);

/* Sublime Text: exact official orange folded S mark on dark slate icon */
export const SublimeLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#4B4B4B',
      border: '2px solid #FF9800',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
      <path
        d="M20.953.004a.397.397 0 0 0-.18.017L3.225 5.585c-.175.055-.323.214-.402.398a.42.42 0 0 0-.06.22v5.726a.42.42 0 0 0 .06.22c.079.183.227.341.402.397l7.454 2.364-7.454 2.363c-.255.08-.463.374-.463.655v5.688c0 .282.208.444.463.363l17.55-5.565c.237-.075.426-.336.452-.6.003-.022.013-.04.013-.065V12.06c0-.281-.208-.575-.463-.656L13.4 9.065l7.375-2.339c.255-.08.462-.375.462-.656V.384c0-.211-.117-.355-.283-.38z"
        fill="#FF9800"
      />
    </svg>
  </div>
);

/* Vim: exact official green diamond V vector icon */
export const VimLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#0D2615',
      border: '2px solid #019833',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/vim.svg')}
      alt="Vim"
      style={{ width: size * 0.72, height: size * 0.72, objectFit: 'contain' }}
    />
  </div>
);

/* Windsurf: exact official wave mark from windsurf.com */
export const WindsurfLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      overflow: 'hidden',
      backgroundColor: '#F9F3E9',
      border: '2px solid #0B100F',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/windsurf.svg')}
      alt="Windsurf"
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </div>
);

/* Kiro: exact official purple ghost icon from kiro.dev */
export const KiroLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      overflow: 'hidden',
      backgroundColor: '#9046FF',
      border: '2px solid #C4B5FD',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/kiro.svg')}
      alt="Kiro"
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </div>
);

/* Antigravity: exact official Google Antigravity rainbow arch icon */
export const AntigravityLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#FFFFFF',
      border: '2px solid #E2E8F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/antigravity.svg')}
      alt="Antigravity"
      style={{ width: size * 0.84, height: size * 0.84, objectFit: 'contain' }}
    />
  </div>
);

/* v0 by Vercel: exact official geometric v0 vector mark */
export const V0Logo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#0A0A0A',
      border: '2px solid #52525B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none">
      <path
        d="M14.066 6.028v2.22h5.729q.075-.001.148.005l-5.853 5.752a2 2 0 0 1-.024-.309V8.247h-2.353v5.45c0 2.322 1.935 4.222 4.258 4.222h5.675v-2.22h-5.675q-.03 0-.059-.003l5.729-5.629q.006.082.006.166v5.465H24v-5.465a4.204 4.204 0 0 0-4.205-4.205zM0 8.245l8.28 9.266c.839.94 2.396.346 2.396-.914V8.245H8.19v5.44l-4.86-5.44Z"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* Lovable: exact official gradient heart icon from lovable.dev */
export const LovableLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#141418',
      border: '2px solid #F472B6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/lovable.svg')}
      alt="Lovable"
      style={{ width: size * 0.68, height: size * 0.68, objectFit: 'contain' }}
    />
  </div>
);

/* Supabase: exact official emerald lightning mark */
export const SupabaseLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#0E1F1A',
      border: '2px solid #3ECF8E',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 24 24" fill="none">
      <path
        d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z"
        fill="#3ECF8E"
      />
    </svg>
  </div>
);

/* GitHub: exact official Octocat mark */
export const GithubLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#161B22',
      border: '2px solid #8B949E',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
        fill="#FFFFFF"
      />
    </svg>
  </div>
);

/* Vercel: exact official triangle mark */
export const VercelLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#000000',
      border: '2px solid #FFFFFF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
      <path d="m12 1.608 12 20.784H0Z" fill="#FFFFFF" />
    </svg>
  </div>
);

/* Figma: exact official 5-color vector icon */
export const FigmaLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      backgroundColor: '#1E1E1E',
      border: '2px solid #A259FF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/figma.svg')}
      alt="Figma"
      style={{ width: size * 0.68, height: size * 0.68, objectFit: 'contain' }}
    />
  </div>
);

/* Google Stitch: exact official icon from stitch.withgoogle.com */
export const StitchLogo: React.FC<LogoProps> = ({ size = 44 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      backgroundColor: '#0B0F19',
      border: '2px solid #38BDF8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    <img
      src={resolveLogoSrc('/assets/logos/stitch.png')}
      alt="Google Stitch"
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </div>
);
