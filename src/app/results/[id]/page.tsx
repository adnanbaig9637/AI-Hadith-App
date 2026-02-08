import { hadiths } from '@/data/hadiths';
import { notFound } from 'next/navigation';
import { SummaryCard } from './components/SummaryCard';
import { ActionsSidebar } from './components/ActionsSidebar';
import { HadithDisplayTabs } from './components/HadithDisplayTabs';

export async function generateStaticParams() {
  return hadiths.map((hadith) => ({
    id: hadith.id.toString(),
  }));
}

type Props = {
  params: { id: string };
};

export default function ResultPage({ params }: Props) {
  const hadith = hadiths.find((h) => h.id === params.id);

  if (!hadith) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-12">
          
          <div className="lg:col-span-3">
            <SummaryCard hadith={hadith} />
            <main className="mt-8">
              <HadithDisplayTabs hadith={hadith} />
            </main>
          </div>
          
          <aside className="lg:col-span-1 mt-8 lg:mt-0">
            <ActionsSidebar hadith={hadith} />
          </aside>
        </div>
      </div>
    </div>
  );
}
