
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

export function ProfileView() {
  return (
    <div className="bg-background">
       <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10 p-4 border-b">
        <h1 className="text-2xl font-headline font-bold text-primary text-center">
            My Profile
        </h1>
      </header>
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
