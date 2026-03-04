import React, { useMemo } from 'react';
import { useRouter } from 'next/router';
import { usePublicStoriesQuery } from '@/entities/public-story';
import { ExploreFilterBar, ExploreTabs, ExploreFilterState, ExploreTab } from '@/features/explore-filter';
import { ExploreHeader } from '../ExploreHeader/ExploreHeader';
import { PublicStoryGrid } from '../PublicStoryGrid/PublicStoryGrid';
import { Pagination } from '@/widgets/stories-library/ui/Pagination/Pagination';
import styles from './Explore.module.scss';

const ITEMS_PER_PAGE = 12;

export const Explore: React.FC = () => {
  const router = useRouter();

  // Parse filters from URL query params
  const filters = useMemo<ExploreFilterState>(() => {
    if (!router.isReady) {
      return {
        search: '',
        genre: 'all',
        tab: 'trending',
      };
    }

    const { search, genre, tab } = router.query;

    return {
      search: (search as string) || '',
      genre: (genre as string) || 'all',
      tab: (tab as ExploreTab) || 'trending',
    };
  }, [router.isReady, router.query]);

  const page = useMemo(() => {
    if (!router.isReady) return 1;
    const { page } = router.query;
    return page ? parseInt(page as string, 10) : 1;
  }, [router.isReady, router.query]);

  // Update URL when filters change
  const handleFilterChange = (newFilters: Partial<ExploreFilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };

    // Update URL query params
    const query: Record<string, string> = {};
    if (updatedFilters.search) query.search = updatedFilters.search;
    if (updatedFilters.genre !== 'all') query.genre = updatedFilters.genre;
    if (updatedFilters.tab !== 'trending') query.tab = updatedFilters.tab;
    if (page > 1) query.page = page.toString();

    router.push(
      {
        pathname: router.pathname,
        query,
      },
      undefined,
      { shallow: true }
    );
  };

  const handleTabChange = (tab: ExploreTab) => {
    handleFilterChange({ tab });
    handlePageChange(1);
  };

  const handlePageChange = (newPage: number) => {
    const query: Record<string, string> = {};
    if (filters.search) query.search = filters.search;
    if (filters.genre !== 'all') query.genre = filters.genre;
    if (filters.tab !== 'trending') query.tab = filters.tab;
    if (newPage > 1) query.page = newPage.toString();

    router.push(
      {
        pathname: router.pathname,
        query,
      },
      undefined,
      { shallow: true }
    );

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build query params for API
  const queryParams = {
    search: filters.search || undefined,
    genre: filters.genre !== 'all' ? filters.genre : undefined,
    tab: filters.tab,
    page,
    limit: ITEMS_PER_PAGE,
  };

  const { data, isLoading } = usePublicStoriesQuery(queryParams);

  return (
    <div className={styles.explore}>
      <ExploreHeader />
      
      <ExploreTabs activeTab={filters.tab} onTabChange={handleTabChange} />

      <div className={styles.filterSection}>
        <ExploreFilterBar filters={filters} onFilterChange={handleFilterChange} />
      </div>

      <div className={styles.content}>
        <PublicStoryGrid stories={data?.stories || []} isLoading={isLoading} />

        {data && data.totalPages > 0 && (
          <Pagination
            currentPage={data.page}
            totalPages={data.totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};
