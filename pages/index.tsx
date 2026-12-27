import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import type { GetStaticProps } from 'next';
import { useApp } from '../contexts/AppContext';
import { useTransition } from '../contexts/TransitionContext';
import NavigationColumns, { type HomePreviewData } from '../components/layout/NavigationColumns';
import { getAllPosts } from '../lib/blog';
import { webProjects } from '../data/projects';

export default function Home({ previewData }: { previewData: HomePreviewData }) {
  const router = useRouter();
  const { navigateTo } = useTransition();
  const {
    linesAnimated, pulsingNormalIndices, pulsingReverseIndices,
    textVisible, animationsComplete, isInverted, columnPhase,
    randomHudTexts, branchText1, branchText2, branchText3, branchText4,
    handleColumnMouseEnter, handleColumnMouseLeave,
  } = useApp();

  useEffect(() => {
    router.prefetch('/content');
  }, [router]);

  const handleColumnClick = (columnIndex: number) => {
    if (!animationsComplete) return;

    const sectionHashes = ['works', 'experience', 'blog', 'life', 'contact', 'about'];
    if (columnIndex < sectionHashes.length) {
      navigateTo(`/content#${sectionHashes[columnIndex]}`);
    }
  };

  return (
    <>
      <Head>
        <title>Yuebiの博客</title>
        <meta name="description" content="悦笔的博客 · 在夹缝中生存 · 校园网络与技术随笔" />
        <meta property="og:title" content="Yuebiの博客" />
        <meta property="og:description" content="悦笔的博客 · 在夹缝中生存 · 校园网络与技术随笔" />
        <meta property="og:url" content={process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'} />
      </Head>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        <NavigationColumns
          activeSection="home"
          linesAnimated={linesAnimated}
          pulsingNormalIndices={pulsingNormalIndices}
          pulsingReverseIndices={pulsingReverseIndices}
          textVisible={textVisible}
          animationsComplete={animationsComplete}
          isInverted={isInverted}
          columnPhase={columnPhase}
          randomHudTexts={randomHudTexts}
          branchText1={branchText1}
          branchText2={branchText2}
          branchText3={branchText3}
          branchText4={branchText4}
          handleColumnClick={handleColumnClick}
          handleColumnMouseEnter={handleColumnMouseEnter}
          handleColumnMouseLeave={handleColumnMouseLeave}
          previewData={previewData}
        />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<{ previewData: HomePreviewData }> = async () => {
  const posts = getAllPosts();
  return {
    props: {
      previewData: {
        postCount: posts.length,
        projectCount: webProjects.length,
        latestPostTitle: posts[0]?.title || '',
        latestPostDate: posts[0]?.date || '',
      },
    },
  };
};
