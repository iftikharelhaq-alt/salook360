

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ProfileForm } from "./profile-form";

const mockUser = {
  userName: 'Salookians',
  email: 'seeker@example.com',
  bio: 'On a journey of self-improvement and spiritual growth, one step at a time.',
  focusPreference: 'Balancing deen and dunya',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100'
};

export function ProfileView({ header }: { header: React.ReactNode }) {
  return (
    <div className="bg-background">
       {header}
        <div className="p-4 md:p-6 space-y-6">
        <Card>
            <CardHeader>
              <CardTitle className="font-headline">My Profile</CardTitle>
              <CardDescription>This information will be visible on your public profile in the Social Hub.</CardDescription>
            </CardHeader>
            <CardContent>
            <ProfileForm user={mockUser} />
            </CardContent>
        </Card>
        </div>
    </div>
  );
}
