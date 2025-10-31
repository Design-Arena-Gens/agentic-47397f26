"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CreateGroupDialog } from "@/components/groups/create-group-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

export default function GroupsPage() {
  const { user } = useUser();
  const currentUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );
  const groups = useQuery(
    api.groups.getUserGroups,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );

  if (!user || !currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Groups</h1>
          <p className="text-muted-foreground">Manage your expense groups</p>
        </div>
        <CreateGroupDialog userId={currentUser._id} />
      </div>

      {groups && groups.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <Card key={group._id} className="glass-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{group.name}</span>
                  <Badge variant="secondary">
                    <Users className="h-3 w-3 mr-1" />
                    {group.members.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {group.description || "No description"}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="glass-card">
          <CardContent className="py-8 text-center text-muted-foreground">
            <Users className="mx-auto h-12 w-12 mb-2 opacity-50" />
            <p>No groups yet. Create your first group to get started!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
