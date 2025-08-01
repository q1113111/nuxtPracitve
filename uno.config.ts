/* 外部方法 */
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWind3,
  presetWebFonts,
  transformerDirectives,
  transformerVariantGroup
} from 'unocss';

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons(),
    presetWebFonts({
      provider: 'google',
      fonts: {
        'noto-tc': 'Noto Sans TC:400,500,700',
        'noto-sc': 'Noto Sans SC:400,500,700',
        noto: 'Noto Sans:400,500,700',
        teko: 'Teko:700',
        mono: 'Monoton:400'
      }
    })
  ],

  transformers: [transformerDirectives(), transformerVariantGroup()],

  rules: [[/^animate-duration-(\d+)$/, ([, d]) => ({ '--animate-duration': `${d}ms` })]],

  shortcuts: [
    {
      'gs-scroll':
        'scrollbar scrollbar-w-10px scrollbar-track-color-zinc-700 scrollbar-thumb-color-zinc-500 bg-zinc-900',
      'wh-full': 'w-full h-full',
      'flex-center': 'flex justify-center items-center',
      'flex-col-center': 'flex-center flex-col',
      'flex-x-center': 'flex justify-center',
      'flex-y-center': 'flex items-center',
      'i-flex-center': 'inline-flex justify-center items-center',
      'i-flex-x-center': 'inline-flex justify-center',
      'i-flex-y-center': 'inline-flex items-center',
      'flex-col': 'flex flex-col',
      'flex-col-stretch': 'flex-col items-stretch',
      'i-flex-col': 'inline-flex flex-col',
      'i-flex-col-stretch': 'i-flex-col items-stretch',
      'flex-1-hidden': 'flex-1 overflow-hidden',
      'absolute-lt': 'absolute left-0 top-0',
      'absolute-lb': 'absolute left-0 bottom-0',
      'absolute-rt': 'absolute right-0 top-0',
      'absolute-rb': 'absolute right-0 bottom-0',
      'absolute-tl': 'absolute-lt',
      'absolute-tr': 'absolute-rt',
      'absolute-bl': 'absolute-lb',
      'absolute-br': 'absolute-rb',
      'absolute-center': 'absolute-lt flex-center wh-full',
      'fixed-lt': 'fixed left-0 top-0',
      'fixed-lb': 'fixed left-0 bottom-0',
      'fixed-rt': 'fixed right-0 top-0',
      'fixed-rb': 'fixed right-0 bottom-0',
      'fixed-tl': 'fixed-lt',
      'fixed-tr': 'fixed-rt',
      'fixed-bl': 'fixed-lb',
      'fixed-br': 'fixed-rb',
      'fixed-center': 'fixed-lt flex-center wh-full',
      'nowrap-hidden': 'whitespace-nowrap overflow-hidden',
      'ellipsis-text': 'nowrap-hidden text-ellipsis',
      'transition-base': 'transition-all duration-300 ease-in-out'
    },
    [
      /^gs-scroll-(.*)$/,
      ([, c]) => `scrollbar scrollbar-w-${c} scrollbar-track-color-zinc-700 scrollbar-thumb-color-zinc-500`
    ],
    [
      /^show-scroll-on-hover-(.*)$/,
      ([, c]) =>
        `[mask-image:linear-gradient(to_top,_transparent,_black),_linear-gradient(to_left,_transparent_${c}_,black_${c})] [-webkit-mask-image:linear-gradient(to_top,_transparent,_black),_linear-gradient(to_left,_transparent_${c},black_${c})] [mask-size:100%_20000px] [-webkit-mask-size:100%_20000px] [mask-position:left_bottom] [-webkit-mask-position:left_bottom] [transition:mask-position_0.3s,_-webkit-mask-position_0.3s;] hover:([mask-position:left_top] [-webkit-mask-position:left_top])`
    ],
    [
      /table-border-(.*)$/,
      ([, c]) =>
        `border-separate border-spacing-0 border-${c} [&_th,&_td]:(border-t-${c} border-l-${c}) [&_thead_tr:first-child_th]:border-t-0 [&_th:first-child,&_td:first-child]:border-l-0`
    ],
    [/^table-border-color-(.*)$/, ([, c]) => `border-${c} [&_th,&_td]:border-${c}`],
    [/^wh-(.*)$/, ([, c]) => `w-${c} h-${c}`]
  ],

  theme: {
    breakpoints: {
      xs: '390px',
      sm: '768px',
      md: '1024px',
      lg: '1440px',
      xl: '1920px'
    },

    container: {
      maxWidth: {
        xs: '100%',
        sm: '720px',
        md: '960px',
        lg: '1280px',
        xl: '1536px'
      }
    }
  },

  safelist: [
    'i-mdi:shield-lock-outline',
    'i-mdi:account-group-outline',
    'i-mdi:gamepad-variant-outline',
    'i-mdi:podium-gold',
    'i-mdi:chart-multiple',
    'i-mdi:view-dashboard-outline',
    'i-mdi:shield-lock-outline',
    'i-mdi:account-group-outline',
    'i-mdi:gamepad-variant-outline',
    'i-mdi:video-outline',
    'i-mdi:clipboard-text-clock-outline',
    'i-mdi:chart-multiple'
  ]
});
