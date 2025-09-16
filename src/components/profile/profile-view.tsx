

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { NotificationSettings } from "./notification-settings";
import { ProfileForm } from "./profile-form";

const mockUser = {
  displayName: 'Sincere Seeker',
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
            <CardTitle className="font-headline">Edit Profile</CardTitle>
            </CardHeader>
            <CardContent>
            <ProfileForm user={mockUser} />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Notifications</CardTitle>
            </CardHeader>
            <CardContent>
            <NotificationSettings />
            </CardContent>
        </Card>
        </div>
    </div>
  );
}
