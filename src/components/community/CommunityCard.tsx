import Link from 'next/link';
import { Community } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface CommunityCardProps {
  community: Community;
}

export default function CommunityCard({ community }: CommunityCardProps) {
  return (
    <Link href={`/community/${community.id}`}>
      <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-none bg-white rounded-2xl">
        <div className="relative h-32 w-full">
          <Image 
            src={community.bannerUrl} 
            alt={community.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-white shadow-md bg-white">
              <Image src={community.logoUrl} alt={community.name} fill className="object-cover" />
            </div>
            <div>
              <h3 className="text-white font-bold font-headline text-lg drop-shadow-sm">{community.name}</h3>
              <p className="text-white/80 text-xs font-medium italic drop-shadow-sm">{community.slogan}</p>
            </div>
          </div>
        </div>
        <CardContent className="p-4 bg-white">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {community.description}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary text-[10px] px-2 py-0 border-none">
              Verified
            </Badge>
            <Badge variant="outline" className="text-[10px] text-muted-foreground">
              {community.membersInfo.split(',').length} members
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
