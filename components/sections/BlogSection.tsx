import { useMemo, useState, type RefObject } from 'react';
import styles from '../../styles/Home.module.scss';
import cardStyles from '../../styles/BlogPostCard.module.scss';
import sectionStyles from './BlogSection.module.scss';
import SectionHeader from '../shared/SectionHeader';
import type { BlogPostMeta } from '../../types';

interface BlogSectionProps {
  blogSectionRef: RefObject<HTMLDivElement>;
  posts: BlogPostMeta[];
  handleBlogItemClick: (slug: string) => void;
}

export default function BlogSection({
  blogSectionRef,
  posts,
  handleBlogItemClick,
}: BlogSectionProps) {
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [ascending, setAscending] = useState(false);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach(p => (p.tags || []).forEach(t => counts.set(t, (counts.get(t) || 0) + 1)));
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, [posts]);

  const visibleTags = allTags.slice(0, 12);
  const isFiltering = query.trim().length > 0 || selectedTag !== null || ascending;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = posts.filter((post) => {
      if (selectedTag && !(post.tags || []).includes(selectedTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        (post.excerpt || '').toLowerCase().includes(q) ||
        (post.tags || []).some(t => t.toLowerCase().includes(q))
      );
    });
    return ascending ? [...list].reverse() : list;
  }, [posts, query, selectedTag, ascending]);

  const featured = !isFiltering && filtered.length > 0 ? filtered[0] : null;
  const rest = featured ? filtered.slice(1) : filtered;

  const clearFilters = () => {
    setQuery('');
    setSelectedTag(null);
    setAscending(false);
  };

  const renderCard = (post: BlogPostMeta, idx: number, isFeatured = false) => (
    <article
      key={post.slug}
      className={`${cardStyles.card} ${isFeatured ? cardStyles.cardFeatured : ''}`}
      role="link"
      tabIndex={0}
      data-cursor-no-magnetic
      onClick={() => handleBlogItemClick(post.slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleBlogItemClick(post.slug);
        }
      }}
    >
      <div className={cardStyles.cardInner}>
        <div className={cardStyles.cardIndexCol}>
          {isFeatured ? (
            <span className={cardStyles.featuredBadge}>LATEST</span>
          ) : (
            <span className={cardStyles.cardIndex}>{String(idx + 1).padStart(2, '0')}</span>
          )}
        </div>
        <div className={cardStyles.cardContent}>
          <div className={cardStyles.cardHeader}>
            <h4 className={cardStyles.cardTitle}>{post.title}</h4>
            {post.date && <span className={cardStyles.cardDate}>{post.date}</span>}
          </div>
          <p className={cardStyles.cardExcerpt}>{post.excerpt}</p>
          <div className={cardStyles.cardFooter}>
            {post.tags.length > 0 ? (
              <div className={cardStyles.cardTags}>
                {post.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={cardStyles.cardTag}
                    title={`Filter tag: ${tag}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTag(prev => prev === tag ? null : tag);
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            ) : <span />}
            {post.readingTime && (
              <span className={cardStyles.cardReadingTime}>{post.readingTime}</span>
            )}
          </div>
        </div>
        <span className={cardStyles.cardArrow}>→</span>
      </div>
    </article>
  );

  return (
    <div ref={blogSectionRef} className={`${styles.contentSection} ${sectionStyles.blogSection}`}>
      <SectionHeader
        code="SEC-03"
        title="BLOG"
        enTitle="SIGNAL LOG"
        desc="Surviving in the Gap series, campus networking notes and thoughts on AI."
        meta={`${posts.length} POSTS`}
      />

      <div className={sectionStyles.toolbar}>
        <label className={sectionStyles.searchBox}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts, excerpts or tags..."
            aria-label="Search posts"
          />
          {query && (
            <button type="button" className={sectionStyles.clearInput} onClick={() => setQuery('')} aria-label="Clear search">
              ×
            </button>
          )}
        </label>
        <button
          type="button"
          className={`${sectionStyles.sortBtn} ${ascending ? sectionStyles.sortActive : ''}`}
          onClick={() => setAscending(prev => !prev)}
          title="Toggle date order"
        >
          {ascending ? 'Oldest ↑' : 'Newest ↓'}
        </button>
      </div>

      {visibleTags.length > 0 && (
        <div className={sectionStyles.tagBar}>
          {visibleTags.map(tag => (
            <button
              key={tag}
              type="button"
              className={`${sectionStyles.tagChip} ${selectedTag === tag ? sectionStyles.tagChipActive : ''}`}
              onClick={() => setSelectedTag(prev => prev === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
          {isFiltering && (
            <button type="button" className={sectionStyles.resetBtn} onClick={clearFilters}>
              Reset
            </button>
          )}
        </div>
      )}

      <div className={sectionStyles.resultBar}>
        <span>{filtered.length} / {posts.length} SIGNALS</span>
        {selectedTag && <span className={sectionStyles.activeTagHint}>TAG: #{selectedTag}</span>}
      </div>

      {filtered.length === 0 ? (
        <div className={sectionStyles.emptyState}>
          <p>No matching signals found.</p>
          <button type="button" onClick={clearFilters}>Reset filters</button>
        </div>
      ) : (
        <div className={sectionStyles.list}>
          {featured && renderCard(featured, 0, true)}
          {rest.map((post, i) => renderCard(post, featured ? i + 1 : i))}
        </div>
      )}
    </div>
  );
}
