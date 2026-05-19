"use client";

import { demoUsers } from "@/lib/mock-data";
import type { User, UserRole } from "@/lib/types";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface RoleContextValue {
  user: User;
  role: UserRole;
  setRole: (role: UserRole) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>("owner");

  const user = useMemo(() => {
    const match = demoUsers.find((u) => u.role === role);
    return match ?? demoUsers[0];
  }, [role]);

  return (
    <RoleContext.Provider value={{ user, role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
