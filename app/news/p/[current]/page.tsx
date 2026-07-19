import { getNewsList } from '@/app/_libs/microcms';
import { NEWS_LIST_LIMIT } from '@/app/_constants';
import Pagination from '@/app/_components/Pagination';
import ArticleList from '@/app/_components/NewsList';

type Props = {
  params: Promise<{
    current: string;
  }>;
};

export async function generateStaticParams() {
  try {
    const data = await getNewsList({ limit: 1, offset: 0 });
    const totalCount = data.totalCount;
    const totalPages = Math.ceil(totalCount / NEWS_LIST_LIMIT);
    return Array.from({ length: totalPages }, (_, i) => ({
      current: String(i + 1),
    }));
  } catch {
    return [];
  }
}

export default async function Page({ params }: Props) {
  const { current: currentStr } = await params;
  const current = parseInt(currentStr, 10);
  const data = await getNewsList({
    limit: NEWS_LIST_LIMIT,
    offset: NEWS_LIST_LIMIT * (current - 1),
  });
  return (
    <>
      <ArticleList articles={data.contents} />
      <Pagination totalCount={data.totalCount} current={current} basePath="/news" />
    </>
  );
}
