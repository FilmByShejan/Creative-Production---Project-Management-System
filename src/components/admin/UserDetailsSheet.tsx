import { ProfileDetailList } from '@/components/account/ProfileCard';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import type { Profile } from '@/types/profile';

interface UserDetailsSheetProps {
  user: Profile | null;
  onOpenChange: (open: boolean) => void;
}

export function UserDetailsSheet({ user, onOpenChange }: UserDetailsSheetProps) {
  return (
    <Sheet open={user !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {user && (
          <>
            <SheetHeader>
              <SheetTitle>{user.full_name || 'Unnamed user'}</SheetTitle>
              <SheetDescription>{user.email}</SheetDescription>
            </SheetHeader>
            <div className="mt-8">
              <ProfileDetailList profile={user} />
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
