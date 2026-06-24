// app/provider.tsx
"use client";

import React, { useContext, useEffect, useState, useCallback } from "react";
import Header from "./components/header";
import { useUser } from "@clerk/nextjs";
import { createOrUpdateUser } from "./actions/user";
import { UserDetailContext } from "../../context/UserDetailContext";
import { usePathname } from "next/navigation";

function Provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, isLoaded, isSignedIn } = useUser();
  const [userDetail, setUserDetail] = useState<any>("");
  const pathname = usePathname();

  const checkUser = useCallback(async () => {
    if (!user) return;

    try {
      const result = await createOrUpdateUser({
        clerkId: user.id,
        email: user.primaryEmailAddress?.emailAddress ?? "",
        firstname: user.firstName ?? "",
        lastname: user.lastName ?? "",
        imageUrl: user.imageUrl ?? "",
      });
      setUserDetail(result);
    } catch (error) {
      console.error("Provider: User sync FAILED:", error);
    }
  }, [user]);

  useEffect(() => {
    if (isLoaded && isSignedIn && user) {
      checkUser();
    }
  }, [isLoaded, isSignedIn, user, checkUser]);

  const isPublicPage = pathname === "/" || pathname === "/about" || pathname?.startsWith("/view-trip");

  if (!isLoaded && !isPublicPage) {
    return (
      <div>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900 dark:border-white" />
        </div>
      </div>
    );
  }

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <div>
        <Header />
        {children}
      </div>
    </UserDetailContext.Provider>
  );
}

export default Provider;

export const useUserDetail = () => {
  return useContext(UserDetailContext);
};
