"use client";

import { useClerk, useUser } from "@clerk/nextjs";
import { useState } from "react";
import {
  ChevronLeftIcon,
  LogOutIcon,
  Settings,
  UserRoundIcon,
} from "lucide-react";

import { GeneratedAvatar } from "../generatedAvatar";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { useIsMobile } from "@/hooks/use-mobile";

export function DashboardUserButton() {
  const { user, isLoaded } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  const { signOut, openUserProfile } = useClerk();
  const isMobile = useIsMobile();

  if (!isLoaded) {
    return (
      <div className="flex items-center gap-3 p-3">
        <div className="size-9 animate-pulse rounded-full bg-muted" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-muted" />
          <div className="h-2 w-32 animate-pulse rounded bg-muted" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  const name = user.fullName ?? user.firstName ?? "User";
  const email = user.primaryEmailAddress?.emailAddress ?? "";
  const imageUrl = user.imageUrl;

  const handleSignOut = async () => {
    await signOut({
      redirectUrl: "/sign-in",
    });
  };

  const UserAvatar = (
    <div className="flex size-9 shrink-0 items-center justify-center">
      {imageUrl ? (
        <Avatar className="size-9">
          <AvatarImage src={imageUrl} alt={`${name}'s avatar`} />
        </Avatar>
      ) : (
        <GeneratedAvatar seed={name} variant="initials" className="size-9" />
      )}
    </div>
  );

  const UserDetails = (
    <div className="flex min-w-0 flex-1 flex-col text-left">
      <span className="truncate text-sm font-semibold">{name}</span>
      <span className="truncate text-xs text-muted-foreground">{email}</span>
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger className="h-auto size-lg  rounded-lg border border-sidebar-border p-2">
          {UserAvatar}
          {UserDetails}
          <ChevronLeftIcon
            className={`ml-auto size-4 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader className="text-left">
            <div className="mb-2 flex items-center gap-3">
              {UserAvatar}
              <div className="min-w-0">
                <DrawerTitle className="truncate">{name}</DrawerTitle>
                <DrawerDescription className="truncate">
                  {email}
                </DrawerDescription>
              </div>
            </div>
          </DrawerHeader>

          <DrawerFooter>
            <Button variant="outline" onClick={() => openUserProfile()}>
              <Settings className="mr-2 size-4" />
              Account settings
            </Button>

            <Button variant="outline" onClick={handleSignOut}>
              <LogOutIcon className="mr-2 size-4" />
              Sign out
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          size="lg"
          variant="ghost"
          className="h-auto rounded-lg border border-sidebar-border p-2"
        >
          {UserAvatar}
          {UserDetails}
          <ChevronLeftIcon
            className={`ml-auto size-4 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="left"
        align="end"
        sideOffset={8}
        className="w-64"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col gap-1">
            <span className="truncate text-sm font-semibold">{name}</span>
            <span className="truncate text-xs text-muted-foreground">
              {email}
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => openUserProfile()}>
            <UserRoundIcon className="mr-2 size-4" />
            My profile
          </DropdownMenuItem>

          <DropdownMenuItem onSelect={() => openUserProfile()}>
            <Settings className="mr-2 size-4" />
            Account settings
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={handleSignOut}
          className="text-destructive focus:text-destructive"
        >
          <LogOutIcon className="mr-2 size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
