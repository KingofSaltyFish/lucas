import { defineConfig } from 'vitepress'

export default defineConfig({
  cleanUrls: true,
  title: 'Lucas · Aspiring STEM Educator and Competitor',
  description: 'Explore Lucas’s projects, STEM education interests, and math competitions.',
  head: [['meta', { name: 'theme-color', content: '#ededed' }]],
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Projects',
        items: [
          { text: 'All Projects', link: '/projects/' },
          { text: 'Kalman Filter Research', link: '/projects/kalman-filter-research' },
          { text: 'Showdown Arena', link: '/projects/showdown-arena' },
          { text: 'Block Clash', link: '/projects/block-clash' },
          { text: 'Royale Impostor', link: '/projects/royale-impostor' },
          { text: 'Pong', link: '/projects/pong' }
        ]
      },
      { text: 'Education', link: '/#education' },
      { text: 'Competitions', link: '/#competitions' },
      { text: 'GitHub', link: 'https://github.com/KingofSaltyFish' }
    ],
    sidebar: {
      '/projects/': [
        {
          text: 'Selected Projects',
          items: [
            { text: 'Kalman Filter Research', link: '/projects/kalman-filter-research' },
            { text: 'Showdown Arena', link: '/projects/showdown-arena' },
            { text: 'Block Clash', link: '/projects/block-clash' },
            { text: 'Royale Impostor', link: '/projects/royale-impostor' },
            { text: 'Pong', link: '/projects/pong' }
          ]
        }
      ]
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/KingofSaltyFish' }],
    footer: { message: 'Designed and built with VitePress', copyright: '© Lucas' }
  }
})
