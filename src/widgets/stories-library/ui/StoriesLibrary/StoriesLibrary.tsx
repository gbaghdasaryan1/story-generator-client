import React, { useMemo } from 'react';
import { useRouter } from 'next/router';
import { useStoriesQuery, StoryStatus } from '@/entities/story';
import { StoriesFilterBar, StoriesFilterState } from '@/features/stories-filter';
import { PageHeader } from '../PageHeader/PageHeader';
import { StoriesGrid } from '../StoriesGrid/StoriesGrid';
import { Pagination } from '../Pagination/Pagination';
import styles from './StoriesLibrary.module.scss';

const ITEMS_PER_PAGE = 12;

export const StoriesLibrary: React.FC = () => {
  const router = useRouter();
  
  // Parse filters from URL query params
  const filters = useMemo<StoriesFilterState>(() => {
    if (!router.isReady) {
      return {
        search: '',
        status: 'all',
        genre: 'all',
        sortBy: 'createdAt',
        order: 'desc',
        page: 1,
      };
    }

    const { search, status, genre, sortBy, order, page } = router.query;

    return {
      search: (search as string) || '',
      status: (status as StoryStatus | 'all') || 'all',
      genre: (genre as string) || 'all',
      sortBy: (sortBy as 'title' | 'createdAt' | 'updatedAt') || 'createdAt',
      order: ((order as string)?.toLowerCase() || 'desc') as 'asc' | 'desc',
      page: page ? parseInt(page as string, 10) : 1,
    };
  }, [router.isReady, router.query]);

  // Update URL when filters change
  const handleFilterChange = (newFilters: Partial<StoriesFilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };

    // Update URL query params
    const query: Record<string, string> = {};
    if (updatedFilters.search) query.search = updatedFilters.search;
    if (updatedFilters.status !== 'all') query.status = updatedFilters.status;
    if (updatedFilters.genre !== 'all') query.genre = updatedFilters.genre;
    if (updatedFilters.sortBy !== 'createdAt') query.sortBy = updatedFilters.sortBy;
    if (updatedFilters.order !== 'desc') query.order = updatedFilters.order.toLowerCase();
    if (updatedFilters.page > 1) query.page = updatedFilters.page.toString();

    router.push(
      {
        pathname: router.pathname,
        query,
      },
      undefined,
      { shallow: true }
    );
  };

  // Build query params for API
  const queryParams = {
    search: filters.search || undefined,
    status: filters.status !== 'all' ? filters.status : undefined,
    genre: filters.genre !== 'all' ? filters.genre : undefined,
    sortBy: filters.sortBy,
    order: filters.order,
    page: filters.page,
    limit: ITEMS_PER_PAGE,
  };

  const { data, isLoading } = useStoriesQuery();

  const handlePageChange = (page: number) => {
    handleFilterChange({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  console.log(data);
  

  return (
    <div className={styles.library}>
      <PageHeader
        title="My Stories"
        description="Manage and explore your AI-generated stories"
      />

      <StoriesFilterBar filters={filters} onFilterChange={handleFilterChange} />

      <div className={styles.content}>
        <StoriesGrid stories={data?.data || []} isLoading={isLoading} />

        {/* {data && data.totalPages > 0 && (
          <Pagination
            currentPage={data.page}
            totalPages={data.totalPages}
            onPageChange={handlePageChange}
          />
        )} */}
      </div>
    </div>
  );
};
